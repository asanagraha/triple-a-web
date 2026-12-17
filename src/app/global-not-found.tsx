import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { Logo } from "@/components/logo";
import en from "@/content/en.json";
import id from "@/content/id.json";
import { buttonGold } from "@/lib/styles";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${en.notFound.title} | ${en.meta.siteName}`,
  description: en.notFound.body,
  robots: {
    index: false,
    follow: false,
  },
};

/**
 * Self-contained 404 for URLs that match no route. It bypasses the locale
 * layout, so both languages are shown with explicit links.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-navy text-white">
        <div className="h-[3px] bg-gold" />
        <main className="flex min-h-[calc(100vh-3px)] items-center">
          <div className="shell py-16 sm:py-24">
            <Link href="/en">
              <Logo className="h-10 w-auto" />
            </Link>

            <div className="mt-12 max-w-2xl">
              <p className="eyebrow-on-dark">{en.notFound.eyebrow}</p>
              <h1 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">
                {en.notFound.title}
              </h1>
              <p className="mt-4 text-base leading-7 text-white/70">
                {en.notFound.body}
              </p>
              <Link href="/en" className={`${buttonGold} mt-7`}>
                {en.notFound.button}
              </Link>
            </div>

            <div
              lang="id"
              className="mt-12 max-w-2xl border-t border-white/15 pt-8"
            >
              <p className="font-display text-xl text-white sm:text-2xl">
                {id.notFound.title}
              </p>
              <p className="mt-3 text-sm leading-6 text-white/65">
                {id.notFound.body}
              </p>
              <Link
                href="/id"
                className="mt-5 inline-flex text-sm font-semibold text-gold-soft underline decoration-gold underline-offset-4"
              >
                {id.notFound.button}
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
