import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Give",
  description:
    "Support Cal Poly Vibe Coding with a gift through Cal Poly's official giving page.",
  alternates: { canonical: "/give" },
};

const DARK_CARD = {
  background: "rgb(var(--color-dark-rgb))",
  boxShadow:
    "0 16px 40px rgba(var(--color-dark-rgb),0.22), inset 0 1px 0 rgba(var(--color-light-rgb),0.08)",
};

const ACCENT_BUTTON = {
  background: "rgb(var(--color-accent-rgb))",
  color: "rgb(var(--color-dark-rgb))",
};

const arrow =
  "h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

export default function GivePage() {
  return (
    <main className="min-h-screen w-full bg-white">
      <header className="border-b border-neutral-200">
        <div className="container flex items-center justify-between py-4">
          <Link href="/" aria-label="Cal Poly Vibe Coding Club home">
            <Image
              src="/assets/CPVC_Full_Cropped.png"
              alt="Cal Poly Vibe Coding Club logo"
              width={160}
              height={40}
              className="h-9 w-auto"
              priority
            />
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-black/70 transition-colors hover:text-black"
          >
            Back to site
          </Link>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="section-header mb-10 md:mb-12">
            <p className="section-kicker">Give</p>
            <h1 className="section-title mb-6 max-w-4xl">
              Support Cal Poly Vibe Coding
            </h1>
            <p className="section-intro !font-medium !leading-relaxed">
              Gifts to the club are made through Cal Poly&rsquo;s official
              giving page and designated to Cal Poly Vibe Coding Club.
            </p>
          </div>

          <article
            className="relative max-w-3xl overflow-hidden rounded-2xl border border-white/10 p-8 md:p-12"
            style={DARK_CARD}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand-700 to-brand-400"
            />
            <span className="mb-3 block text-[11px] uppercase tracking-[0.2em] text-white/60">
              General support gift
            </span>
            <p className="mb-4 !text-4xl !font-light !leading-none tracking-[-0.03em] !text-white md:!text-5xl">
              Give any amount
            </p>
            <p className="mb-8 max-w-xl !text-base !font-medium !leading-relaxed !text-white/75">
              Every gift supports the club and the students in it. You choose
              the amount on Cal Poly&rsquo;s secure giving page.
            </p>
            <a
              href={siteConfig.givingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-jiggle group w-full justify-center gap-2 py-4 text-base font-medium shadow-md shadow-black/30 sm:w-auto sm:px-8"
              style={ACCENT_BUTTON}
            >
              Give to Cal Poly Vibe Coding
              <ArrowUpRight className={arrow} />
            </a>
          </article>

          <p className="mt-6 !text-sm !font-medium !leading-relaxed !text-neutral-600">
            Questions about giving?{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-black underline underline-offset-4 hover:text-black/70"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
