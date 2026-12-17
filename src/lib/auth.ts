import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { normalizeAccessCode } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";

const ADMIN_COOKIE = "ta_admin_session";
const CLIENT_COOKIE = "ta_client_session";
const ADMIN_TTL_SECONDS = 60 * 60 * 8;
const CLIENT_TTL_SECONDS = 60 * 60 * 24 * 7;

type SessionRole = "admin" | "client";

type SessionPayload = {
  sub: string;
  role: SessionRole;
  exp: number;
  /** Access-code version for client sessions; changing the code logs out old sessions. */
  ver?: number;
};

function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET is not configured.");
  }
  return secret;
}

function sign(value: string): string {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

function safeEqual(left: Buffer, right: Buffer): boolean {
  return left.length === right.length && timingSafeEqual(left, right);
}

function createToken(payload: SessionPayload): string {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body)}`;
}

function readToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;

  const [body, signature] = token.split(".");
  if (!body || !signature) return null;

  const expected = sign(body);
  const provided = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (!safeEqual(provided, expectedBuffer)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8"),
    ) as SessionPayload;

    if (
      typeof payload.sub !== "string" ||
      (payload.role !== "admin" && payload.role !== "client") ||
      typeof payload.exp !== "number" ||
      payload.exp <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge,
    secure: (process.env.NEXT_PUBLIC_SITE_URL ?? "").startsWith("https://"),
  };
}

export function isAuthConfigured(): boolean {
  return Boolean(
    process.env.SESSION_SECRET &&
      process.env.ADMIN_EMAIL &&
      process.env.ADMIN_PASSWORD_HASH,
  );
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${hash}`;
}

export function verifyPassword(password: string, encoded: string): boolean {
  // ":" is the current format; "$" is accepted for older local hashes.
  const [scheme, salt, hash] = encoded.includes(":")
    ? encoded.split(":")
    : encoded.split("$");
  if (scheme !== "scrypt" || !salt || !hash) return false;

  const candidate = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");

  return safeEqual(candidate, expected);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminEmail || !adminHash) return false;

  const emailMatches = email.trim().toLowerCase() === adminEmail;
  const passwordMatches = verifyPassword(password, adminHash);

  return emailMatches && passwordMatches;
}

export async function setAdminSession(): Promise<void> {
  const expiresAt = Math.floor(Date.now() / 1000) + ADMIN_TTL_SECONDS;
  const store = await cookies();

  store.set(
    ADMIN_COOKIE,
    createToken({ sub: "admin", role: "admin", exp: expiresAt }),
    cookieOptions(ADMIN_TTL_SECONDS),
  );
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const payload = readToken(store.get(ADMIN_COOKIE)?.value);
  return payload?.role === "admin" ? payload : null;
}

export async function requireAdmin(): Promise<SessionPayload> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}

export async function clearAdminSession(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}

export function hashAccessCode(code: string): string {
  return createHmac("sha256", getSecret())
    .update(normalizeAccessCode(code))
    .digest("hex");
}

export async function findClientByAccessCode(code: string) {
  const normalized = normalizeAccessCode(code);
  if (normalized.length < 6) return null;

  return db.client.findFirst({
    where: {
      accessCodeHash: hashAccessCode(normalized),
      accessCodeRevokedAt: null,
    },
  });
}

export async function setClientSession(
  clientId: string,
  codeVersion: number,
): Promise<void> {
  const expiresAt = Math.floor(Date.now() / 1000) + CLIENT_TTL_SECONDS;
  const store = await cookies();

  store.set(
    CLIENT_COOKIE,
    createToken({ sub: clientId, role: "client", exp: expiresAt, ver: codeVersion }),
    cookieOptions(CLIENT_TTL_SECONDS),
  );
}

export async function getClientSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const payload = readToken(store.get(CLIENT_COOKIE)?.value);
  return payload?.role === "client" ? payload : null;
}

export async function getCurrentClient() {
  const session = await getClientSession();
  if (!session) return null;

  const client = await db.client.findUnique({
    where: { id: session.sub },
    include: {
      case: {
        include: {
          steps: { orderBy: { position: "asc" } },
          requirements: { orderBy: { position: "asc" } },
        },
      },
      documents: { orderBy: { createdAt: "desc" } },
      consultations: { orderBy: { scheduledAt: "desc" } },
    },
  });

  // Revoking or replacing the code ends every existing session for that client.
  if (
    !client ||
    !client.accessCodeHash ||
    client.accessCodeRevokedAt ||
    session.ver !== (client.accessCodeSetAt?.getTime() ?? 0)
  ) {
    return null;
  }

  return client;
}

export async function requireClient(locale: Locale) {
  const client = await getCurrentClient();
  if (!client) redirect(localePath(locale, "/portal"));
  return client;
}

export async function clearClientSession(): Promise<void> {
  const store = await cookies();
  store.delete(CLIENT_COOKIE);
}
