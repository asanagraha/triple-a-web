import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { PrismaClient } from "@prisma/client";

try {
  process.loadEnvFile(".env");
} catch {
  // .env is optional when variables are provided by the shell.
}

const db = new PrismaClient();

const secret = process.env.SESSION_SECRET;
if (!secret) {
  console.error("SESSION_SECRET is missing. Copy .env.example to .env first.");
  process.exit(1);
}

function normalizeCode(code) {
  return code.replace(/[^a-z0-9]/gi, "").toUpperCase();
}

function hashAccessCode(code) {
  return createHmac("sha256", secret)
    .update(normalizeCode(code))
    .digest("hex");
}

function atDaysFromNow(days, hour, minute = 0) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, minute, 0, 0);
  return date;
}

function daysAgo(days, hour = 9, minute = 0) {
  return atDaysFromNow(-days, hour, minute);
}

function escapePdf(text) {
  return String(text).replace(/[\\()]/g, (match) => `\\${match}`);
}

/** Minimal valid one-page PDF so seeded downloads open in any viewer. */
function buildPdf(title, lines) {
  const stream = [
    "BT",
    "/F1 18 Tf",
    "72 760 Td",
    `(${escapePdf(title)}) Tj`,
    "/F1 10 Tf",
    "0 -28 Td",
    ...lines.flatMap((line) => [`(${escapePdf(line)}) Tj`, "0 -16 Td"]),
    "ET",
  ].join("\n");

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objects.forEach((body, index) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
  });

  const xrefStart = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return Buffer.from(pdf, "latin1");
}

const en = JSON.parse(
  readFileSync(new URL("../src/content/en.json", import.meta.url), "utf8"),
);
const id = JSON.parse(
  readFileSync(new URL("../src/content/id.json", import.meta.url), "utf8"),
);

const articleMeta = [
  {
    slug: "lkpm-reporting-pt-pma",
    serviceSlug: "corporate-reporting",
    publishedAt: new Date("2026-12-10T09:00:00.000Z"),
  },
  {
    slug: "phr-pbjt-tax-villa-restaurant-bali",
    serviceSlug: "tax-advisory",
    publishedAt: new Date("2026-12-02T09:00:00.000Z"),
  },
  {
    slug: "company-liquidation-indonesia",
    serviceSlug: "company-setup-closure",
    publishedAt: new Date("2026-11-25T09:00:00.000Z"),
  },
  {
    slug: "pt-pma-preparation",
    serviceSlug: "pt-pma-package",
    publishedAt: new Date("2026-11-18T09:00:00.000Z"),
  },
  {
    slug: "kitas-or-kitap",
    serviceSlug: "immigration",
    publishedAt: new Date("2026-11-04T09:00:00.000Z"),
  },
  {
    slug: "first-steps-in-a-dispute",
    serviceSlug: "dispute-resolution",
    publishedAt: new Date("2026-10-21T09:00:00.000Z"),
  },
];

async function seedArticles() {
  for (const meta of articleMeta) {
    const sourceEn = en.insights.items[meta.slug];
    const sourceId = id.insights.items[meta.slug];

    await db.article.upsert({
      where: { slug: meta.slug },
      update: {},
      create: {
        slug: meta.slug,
        titleEn: sourceEn.title,
        titleId: sourceId.title,
        excerptEn: sourceEn.excerpt,
        excerptId: sourceId.excerpt,
        bodyEn: sourceEn.body.join("\n\n"),
        bodyId: sourceId.body.join("\n\n"),
        categoryEn: sourceEn.category,
        categoryId: sourceId.category,
        serviceSlug: meta.serviceSlug,
        published: true,
        publishedAt: meta.publishedAt,
      },
    });
  }
}

const inquirySeed = [
  {
    id: "seed-inquiry-1",
    name: "Clara Bennett",
    email: "clara.bennett@lumenworks.io",
    phone: "+62 811 2040 118",
    service: "pt-pma-package",
    preferredDate: "2026-12-18",
    preferredTime: "10:00",
    message:
      "We are opening a design studio in Jakarta and need to confirm the ownership structure and investor KITAS path before signing the lease.",
    locale: "en",
    pagePath: "/en/pt-pma",
    status: "new",
    createdAt: daysAgo(1, 9, 24),
  },
  {
    id: "seed-inquiry-2",
    name: "Siti Rahmawati",
    email: "siti.rahmawati@nusarasa.id",
    phone: "+62 812 3310 552",
    service: "business-legality",
    preferredDate: "2026-12-19",
    preferredTime: "14:30",
    message:
      "Our restaurant licence is up for renewal and we have added a delivery activity that may need an additional permit.",
    locale: "id",
    pagePath: "/id/services/business-legality",
    status: "contacted",
    createdAt: daysAgo(2, 15, 10),
  },
  {
    id: "seed-inquiry-3",
    name: "Thomas van Dijk",
    email: "t.vandijk@harborline.nl",
    phone: "+62 813 9080 441",
    service: "immigration",
    preferredDate: "2026-12-22",
    preferredTime: "09:30",
    message:
      "My work KITAS expires in March. I would like to understand the extension requirements and whether my spouse can be included.",
    locale: "en",
    pagePath: "/en/immigration",
    status: "new",
    createdAt: daysAgo(3, 11, 42),
  },
  {
    id: "seed-inquiry-4",
    name: "Maya Kusuma",
    email: "maya@arunika.co.id",
    phone: "+62 815 7700 209",
    service: "company-setup-closure",
    preferredDate: "2026-12-20",
    preferredTime: "13:00",
    message:
      "We need to close an inactive subsidiary and want to confirm the liquidation steps and tax clearance requirements.",
    locale: "id",
    pagePath: "/id/services/company-setup-closure",
    status: "contacted",
    createdAt: daysAgo(4, 10, 5),
  },
  {
    id: "seed-inquiry-5",
    name: "Olivia Chen",
    email: "olivia.chen@meridiancap.com",
    phone: "+65 8123 4400",
    service: "legal-assistance",
    preferredDate: "2026-12-23",
    preferredTime: "16:00",
    message:
      "We are reviewing a shareholder agreement for a new joint venture and need a local-law review before the board meeting.",
    locale: "en",
    pagePath: "/en/services/legal-assistance",
    status: "new",
    createdAt: daysAgo(5, 8, 55),
  },
  {
    id: "seed-inquiry-6",
    name: "Bayu Hartono",
    email: "bayu@baysidetrade.com",
    phone: "+62 817 6600 310",
    service: "dispute-resolution",
    preferredDate: "2026-12-17",
    preferredTime: "11:00",
    message:
      "A supplier has stopped deliveries despite an active contract. We need to protect our position before the next production cycle.",
    locale: "en",
    pagePath: "/en/resolution",
    status: "closed",
    createdAt: daysAgo(8, 17, 20),
  },
];

async function seedInquiries() {
  for (const inquiry of inquirySeed) {
    await db.inquiry.upsert({
      where: { id: inquiry.id },
      update: {},
      create: inquiry,
    });
  }

  // Tidy up the two original demo rows.
  await db.inquiry.updateMany({
    where: { email: "daniel.weber@example.com" },
    data: { email: "daniel.weber@northline.co" },
  });
  await db.inquiry.updateMany({
    where: { email: "siti.rahmawati@example.com" },
    data: { email: "siti.rahmawati@nusarasa.id" },
  });
}

const clientSeed = [
  {
    id: "seed-client-daniel",
    name: "Daniel Weber",
    email: "daniel.weber@northline.co",
    formerEmail: "daniel.weber@example.com",
    company: "Northline Consulting",
    service: "pt-pma-package",
    status: "notary_process",
    renewalIn: 45,
    demoCode: "TA-DEMO-2026",
  },
  {
    id: "seed-client-nadia",
    name: "Nadia Pratama",
    email: "nadia@kopinusa.id",
    formerEmail: "nadia.pratama@example.com",
    company: "Kopi Nusa",
    service: "business-legality",
    status: "approval",
    renewalIn: 120,
  },
  {
    id: "seed-client-hannah",
    name: "Hannah Park",
    email: "hannah.park@meridiancap.com",
    company: "Meridian Capital",
    service: "immigration",
    status: "document_verification",
    renewalIn: 28,
  },
  {
    id: "seed-client-rizky",
    name: "Rizky Maulana",
    email: "rizky@arunika.co.id",
    company: "PT Arunika Logistik",
    service: "company-setup-closure",
    status: "approval",
    renewalIn: 76,
  },
];

async function seedClients() {
  // Clear all existing client data (cascades to Case, CaseStep, CaseRequirement,
  // Consultation, Document, and DocumentFile) so only the 4 curated clients exist.
  await db.client.deleteMany({});

  const byKey = {};

  for (const definition of clientSeed) {
    const existing = await db.client.findFirst({
      where: {
        email: {
          in: [definition.email, definition.formerEmail].filter(Boolean),
        },
      },
      include: { case: true },
    });

    let client = existing;

    if (existing) {
      client = await db.client.update({
        where: { id: existing.id },
        data: {
          name: definition.name,
          email: definition.email,
          company: definition.company,
        },
        include: { case: true },
      });

      if (existing.case) {
        await db.case.update({
          where: { id: existing.case.id },
          data: {
            service: definition.service,
            status: definition.status,
            renewalDate: atDaysFromNow(definition.renewalIn, 12),
          },
        });
      } else {
        await db.case.create({
          data: {
            clientId: client.id,
            service: definition.service,
            status: definition.status,
            renewalDate: atDaysFromNow(definition.renewalIn, 12),
          },
        });
      }

      if (definition.demoCode && !existing.accessCodeHash) {
        await db.client.update({
          where: { id: client.id },
          data: {
            accessCodeHash: hashAccessCode(definition.demoCode),
            accessCodeSetAt: new Date(),
            accessCodeRevokedAt: null,
          },
        });
      }
    } else {
      client = await db.client.create({
        data: {
          id: definition.id,
          name: definition.name,
          email: definition.email,
          company: definition.company,
          ...(definition.demoCode
            ? {
                accessCodeHash: hashAccessCode(definition.demoCode),
                accessCodeSetAt: new Date(),
              }
            : {}),
          case: {
            create: {
              service: definition.service,
              status: definition.status,
              renewalDate: atDaysFromNow(definition.renewalIn, 12),
            },
          },
        },
        include: { case: true },
      });
    }

    byKey[definition.id] = client;
  }

  return byKey;
}

const consultationSeed = [
  {
    id: "seed-consult-daniel-1",
    clientId: "seed-client-daniel",
    service: "pt-pma-package",
    topicKey: "documents",
    scheduledAt: atDaysFromNow(-26, 10, 0),
    durationMin: 45,
    mode: "video",
    status: "completed",
    lawyer: "Akira Wijaya",
    reference: "TA-2026-0184",
  },
  {
    id: "seed-consult-daniel-2",
    clientId: "seed-client-daniel",
    service: "pt-pma-package",
    topicKey: "structure",
    scheduledAt: atDaysFromNow(-9, 14, 0),
    durationMin: 60,
    mode: "office",
    status: "completed",
    lawyer: "Alit Pramudya",
    reference: "TA-2026-0211",
  },
  {
    id: "seed-consult-daniel-3",
    clientId: "seed-client-daniel",
    service: "pt-pma-package",
    topicKey: "approval",
    scheduledAt: atDaysFromNow(4, 10, 30),
    durationMin: 45,
    mode: "video",
    status: "scheduled",
    lawyer: "Akira Wijaya",
    reference: "TA-2026-0246",
  },
  {
    id: "seed-consult-daniel-4",
    clientId: "seed-client-daniel",
    service: "business-legality",
    topicKey: "licensing",
    scheduledAt: atDaysFromNow(24, 9, 0),
    durationMin: 30,
    mode: "video",
    status: "scheduled",
    lawyer: "Agus Santoso",
    reference: "TA-2027-0007",
  },
  {
    id: "seed-consult-nadia-1",
    clientId: "seed-client-nadia",
    service: "business-legality",
    topicKey: "licensing",
    scheduledAt: atDaysFromNow(-18, 11, 0),
    durationMin: 45,
    mode: "office",
    status: "completed",
    lawyer: "Agus Santoso",
    reference: "TA-2026-0192",
  },
  {
    id: "seed-consult-nadia-2",
    clientId: "seed-client-nadia",
    service: "business-legality",
    topicKey: "approval",
    scheduledAt: atDaysFromNow(7, 13, 30),
    durationMin: 30,
    mode: "video",
    status: "scheduled",
    lawyer: "Agus Santoso",
    reference: "TA-2026-0249",
  },
  {
    id: "seed-consult-hannah-1",
    clientId: "seed-client-hannah",
    service: "immigration",
    topicKey: "immigration",
    scheduledAt: atDaysFromNow(-3, 9, 30),
    durationMin: 45,
    mode: "video",
    status: "completed",
    lawyer: "Alit Pramudya",
    reference: "TA-2026-0228",
  },
  {
    id: "seed-consult-hannah-2",
    clientId: "seed-client-hannah",
    service: "immigration",
    topicKey: "documents",
    scheduledAt: atDaysFromNow(11, 15, 0),
    durationMin: 45,
    mode: "video",
    status: "scheduled",
    lawyer: "Alit Pramudya",
    reference: "TA-2026-0253",
  },
  {
    id: "seed-consult-rizky-1",
    clientId: "seed-client-rizky",
    service: "company-setup-closure",
    topicKey: "documents",
    scheduledAt: atDaysFromNow(-12, 10, 0),
    durationMin: 60,
    mode: "office",
    status: "completed",
    lawyer: "Akira Wijaya",
    reference: "TA-2026-0205",
  },
  {
    id: "seed-consult-rizky-2",
    clientId: "seed-client-rizky",
    service: "company-setup-closure",
    topicKey: "approval",
    scheduledAt: atDaysFromNow(2, 14, 0),
    durationMin: 30,
    mode: "phone",
    status: "scheduled",
    lawyer: "Akira Wijaya",
    reference: "TA-2026-0244",
  },
];

const caseProgressSeed = {
  "seed-client-daniel": {
    steps: [
      { title: "Document collection", note: null, status: "done" },
      { title: "Notary preparation", note: null, status: "done" },
      {
        title: "Deed signing",
        note: "Session scheduled with the notary in Denpasar.",
        status: "current",
      },
      { title: "OSS registration", note: null, status: "upcoming" },
      { title: "PT PMA licence issued", note: null, status: "upcoming" },
    ],
    requirements: [
      {
        label: "Passport scan of all shareholders",
        note: "Colour scan, all pages.",
        status: "needed",
      },
      {
        label: "Proof of company address",
        note: "Lease agreement for the Bali office.",
        status: "received",
      },
      {
        label: "Articles of association draft",
        note: "Reviewed against the approved structure.",
        status: "verified",
      },
    ],
  },
  "seed-client-nadia": {
    steps: [
      { title: "Licence audit", note: null, status: "done" },
      { title: "OSS submission", note: null, status: "done" },
      { title: "Sector permit review", note: null, status: "current" },
      { title: "Licences issued", note: null, status: "upcoming" },
    ],
    requirements: [
      {
        label: "NIB and OSS account details",
        note: null,
        status: "received",
      },
      {
        label: "Outlet floor plan",
        note: "Signed by the building owner.",
        status: "needed",
      },
    ],
  },
  "seed-client-hannah": {
    steps: [
      { title: "Eligibility review", note: null, status: "done" },
      { title: "Document verification", note: null, status: "current" },
      { title: "Sponsor filing", note: null, status: "upcoming" },
      { title: "Stay permit issued", note: null, status: "upcoming" },
    ],
    requirements: [
      {
        label: "Passport valid for at least 18 months",
        note: null,
        status: "verified",
      },
      {
        label: "Sponsor letter",
        note: "On company letterhead, signed by a director.",
        status: "needed",
      },
    ],
  },
  "seed-client-rizky": {
    steps: [
      { title: "Name reservation", note: null, status: "done" },
      { title: "Deed preparation", note: null, status: "done" },
      { title: "Ministry approval", note: null, status: "current" },
      { title: "Tax registration", note: null, status: "upcoming" },
    ],
    requirements: [
      {
        label: "KTP and NPWP of directors",
        note: null,
        status: "received",
      },
      {
        label: "Office lease agreement",
        note: null,
        status: "needed",
      },
    ],
  },
};

async function seedCaseProgress(byKey) {
  for (const [clientKey, progress] of Object.entries(caseProgressSeed)) {
    const client = byKey[clientKey];
    if (!client?.case) continue;

    const slug = clientKey.replace("seed-client-", "");

    for (const [index, step] of progress.steps.entries()) {
      const id = `seed-step-${slug}-${index + 1}`;
      await db.caseStep.upsert({
        where: { id },
        update: {},
        create: {
          id,
          caseId: client.case.id,
          title: step.title,
          note: step.note,
          status: step.status,
          position: index,
        },
      });
    }

    for (const [index, requirement] of progress.requirements.entries()) {
      const id = `seed-requirement-${slug}-${index + 1}`;
      await db.caseRequirement.upsert({
        where: { id },
        update: {},
        create: {
          id,
          caseId: client.case.id,
          label: requirement.label,
          note: requirement.note,
          status: requirement.status,
          position: index,
        },
      });
    }
  }
}

async function seedConsultations(byKey) {
  for (const item of consultationSeed) {
    const client = byKey[item.clientId];
    if (!client) continue;

    const data = {
      ...item,
      clientId: client.id,
    };

    await db.consultation.upsert({
      where: { id: item.id },
      update: {
        clientId: client.id,
        service: data.service,
        topicKey: data.topicKey,
        scheduledAt: data.scheduledAt,
        durationMin: data.durationMin,
        mode: data.mode,
        status: data.status,
        lawyer: data.lawyer,
        reference: data.reference,
      },
      create: data,
    });
  }
}

const documentSeed = [
  {
    id: "seed-doc-daniel-1",
    clientId: "seed-client-daniel",
    originalName: "Passport — Daniel Weber.pdf",
    storedName: "seed-doc-daniel-1.pdf",
    category: "Identity",
    status: "verified",
    createdDaysAgo: 32,
    lines: ["Identity document on file.", "Verified against the original."],
  },
  {
    id: "seed-doc-daniel-2",
    clientId: "seed-client-daniel",
    originalName: "Draft deed of establishment.pdf",
    storedName: "seed-doc-daniel-2.pdf",
    category: "Corporate",
    status: "in_review",
    createdDaysAgo: 6,
    lines: [
      "Draft deed prepared for Northline Consulting.",
      "Pending final shareholder confirmation.",
    ],
  },
  {
    id: "seed-doc-daniel-3",
    clientId: "seed-client-daniel",
    originalName: "Office lease — Menara Sentraya.pdf",
    storedName: "seed-doc-daniel-3.pdf",
    category: "Domicile",
    status: "verified",
    createdDaysAgo: 21,
    lines: ["Lease agreement for the registered office.", "Domicile confirmed."],
  },
  {
    id: "seed-doc-daniel-4",
    clientId: "seed-client-daniel",
    originalName: "Shareholder resolution.pdf",
    storedName: "seed-doc-daniel-4.pdf",
    category: "Corporate",
    status: "needed",
    createdDaysAgo: 4,
    lines: [
      "Resolution template shared with the client.",
      "Signed copy is required before the notary appointment.",
    ],
  },
  {
    id: "seed-doc-daniel-5",
    clientId: "seed-client-daniel",
    originalName: "NPWP registration form.pdf",
    storedName: "seed-doc-daniel-5.pdf",
    category: "Tax",
    status: "in_review",
    createdDaysAgo: 9,
    lines: ["Tax registration form for the new entity.", "Under review."],
  },
  {
    id: "seed-doc-nadia-1",
    clientId: "seed-client-nadia",
    originalName: "Restaurant licence renewal.pdf",
    storedName: "seed-doc-nadia-1.pdf",
    category: "Licensing",
    status: "in_review",
    createdDaysAgo: 5,
    lines: ["Renewal file for the restaurant licence.", "Submitted for review."],
  },
  {
    id: "seed-doc-nadia-2",
    clientId: "seed-client-nadia",
    originalName: "Delivery activity addendum.pdf",
    storedName: "seed-doc-nadia-2.pdf",
    category: "Licensing",
    status: "needed",
    createdDaysAgo: 3,
    lines: ["Addendum required for the delivery activity."],
  },
  {
    id: "seed-doc-hannah-1",
    clientId: "seed-client-hannah",
    originalName: "KITAS application checklist.pdf",
    storedName: "seed-doc-hannah-1.pdf",
    category: "Immigration",
    status: "verified",
    createdDaysAgo: 14,
    lines: ["Checklist completed and verified."],
  },
  {
    id: "seed-doc-hannah-2",
    clientId: "seed-client-hannah",
    originalName: "Sponsor statement letter.pdf",
    storedName: "seed-doc-hannah-2.pdf",
    category: "Immigration",
    status: "verified",
    createdDaysAgo: 13,
    lines: ["Sponsor statement on file."],
  },
  {
    id: "seed-doc-rizky-1",
    clientId: "seed-client-rizky",
    originalName: "Article of association draft.pdf",
    storedName: "seed-doc-rizky-1.pdf",
    category: "Corporate",
    status: "in_review",
    createdDaysAgo: 7,
    lines: ["Draft articles for the new entity."],
  },
];

async function seedDocuments(byKey) {
  for (const item of documentSeed) {
    const client = byKey[item.clientId];
    if (!client) continue;

    const pdf = buildPdf(item.originalName.replace(/\.pdf$/i, ""), item.lines);
    const bytes = new Uint8Array(pdf);

    await db.document.upsert({
      where: { id: item.id },
      update: {
        clientId: client.id,
        originalName: item.originalName,
        mimeType: "application/pdf",
        size: pdf.length,
        category: item.category,
        status: item.status,
        file: {
          upsert: {
            create: { data: bytes },
            update: { data: bytes },
          },
        },
      },
      create: {
        id: item.id,
        clientId: client.id,
        originalName: item.originalName,
        storedName: item.storedName,
        mimeType: "application/pdf",
        size: pdf.length,
        category: item.category,
        status: item.status,
        createdAt: atDaysFromNow(-item.createdDaysAgo, 9),
        file: {
          create: { data: bytes },
        },
      },
    });
  }
}

async function main() {
  await seedArticles();
  await seedInquiries();
  const byKey = await seedClients();
  await seedCaseProgress(byKey);
  await seedConsultations(byKey);
  await seedDocuments(byKey);

  const counts = {
    articles: await db.article.count(),
    inquiries: await db.inquiry.count(),
    clients: await db.client.count(),
    consultations: await db.consultation.count(),
    documents: await db.document.count(),
    caseSteps: await db.caseStep.count(),
    caseRequirements: await db.caseRequirement.count(),
  };

  console.log("Seed complete:", counts);
  console.log("Demo portal access code: TA-DEMO-2026");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });
