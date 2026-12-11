import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "AI Hackathon Recap",
  description:
    "Recap of the CPVC × OCOB × CPE AI Hackathon, November 13–15, 2026: three days of Cal Poly students building with AI, and the winning projects.",
  alternates: { canonical: "/hackathon" },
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

const stats = [
  { value: "300", label: "Students" },
  { value: "79", label: "Teams" },
  { value: "3 days", label: "November 13–15, 2026" },
  { value: "$10,000", label: "In prizes" },
];

const schedule = [
  {
    day: "Friday",
    text: "Startup Launch Pitch Night. Students pitched ideas and formed teams.",
  },
  {
    day: "Saturday",
    text: "Build day. Teams built with AI, with workshops on customer discovery and pitching.",
  },
  {
    day: "Sunday",
    text: "Teams demoed for industry and startup judges, then finalists pitched on stage.",
  },
];

const winners = [
  {
    place: "1st place",
    name: "Holy Cow",
    description:
      "An AI-powered drone monitoring prototype that tracks cattle, analyzes aerial footage, and gives ranchers actionable insights through a simple dashboard.",
  },
  {
    place: "2nd place",
    name: "Serra",
    description:
      "A search and rescue mesh that detects distress signals and triangulates a response location, using local custom-trained AI classifiers and a Bluetooth mesh network.",
  },
  {
    place: "3rd place",
    name: "Ensure",
    description:
      "An iPhone app that combines property records, LiDAR room scans, and AI-assisted photo analysis to estimate rebuild costs and flag gaps in a homeowner's insurance coverage.",
  },
];

const challengeWinners = [
  {
    award: "Startup Launch Weekend Award",
    name: "Peppr",
    description:
      "A pepper spray device that attaches to your phone, so runners never forget it and never carry extra bulk.",
  },
  {
    award: "OpenAI Challenge",
    name: "Haven",
    description:
      "A camera-free fall alert for care facilities. ESP32 sensors read how the room's Wi-Fi signal changes around a person, and an AI model alerts staff when someone is on the floor.",
  },
  {
    award: "Cal Poly Vibe Coding Award",
    name: "Roame.space",
    description:
      "AI-enabled 3D property tours for real estate agents, with a spatially aware chatbot that answers buyers' questions as they tour.",
  },
];

const sponsors = [
  {
    role: "Sponsor",
    name: "OpenAI",
    description:
      "Supported the prize pool, gave every participant Codex access, ran the Intro to Codex workshop, and judged the OpenAI Challenge.",
  },
  {
    role: "Co-host",
    name: "Orfalea College of Business",
    description:
      "Co-hosted the weekend and funded the event alongside the club.",
  },
  {
    role: "Partner",
    name: "Cal Poly Center for Innovation and Entrepreneurship",
    description:
      "Hosted a stage talk, supported the judges' lunch and Saturday treats, and connected teams to startup resources.",
  },
  {
    role: "Partner",
    name: "Information Systems Department",
    description: "Helped fund the food that kept 300 students building.",
  },
];

const linkClass =
  "btn btn-jiggle group w-full justify-center gap-2 py-4 text-base font-medium shadow-md shadow-black/30 sm:w-auto sm:px-8";
const arrow =
  "h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

export default function HackathonRecapPage() {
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
            <p className="section-kicker">
              CPVC × OCOB × CPE AI Hackathon · Recap
            </p>
            <h1 className="section-title mb-6 max-w-4xl">
              A weekend of students building with AI
            </h1>
            <p className="section-intro !font-medium !leading-relaxed">
              Cal Poly Vibe Coding, the Orfalea College of Business, and Cal
              Poly Entrepreneurs hosted a three-day AI hackathon in San Luis
              Obispo. It was our first collaboration, and the largest hackathon
              in Cal Poly history.
            </p>
          </div>

          <dl className="mb-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 md:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse justify-end gap-2 bg-white p-5 md:p-6"
              >
                <dt className="text-xs uppercase tracking-[0.18em] text-neutral-500">
                  {stat.label}
                </dt>
                <dd className="text-4xl font-light leading-none tracking-[-0.03em] text-black">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <ol className="grid gap-4 md:grid-cols-3">
            {schedule.map((item) => (
              <li key={item.day} className="card p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  {item.day}
                </p>
                <p className="!text-sm !font-medium !leading-relaxed">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-16 md:pb-24" aria-labelledby="winners-heading">
        <div className="container">
          <div className="section-rule mb-12" />
          <h2
            id="winners-heading"
            className="mb-8 text-3xl tracking-tight text-black md:text-4xl"
          >
            Winners
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {winners.map((winner) => (
              <article
                key={winner.name}
                className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 p-6 md:p-7"
                style={DARK_CARD}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand-700 to-brand-400"
                />
                <span className="mb-2 text-[11px] uppercase tracking-[0.2em] text-white/60">
                  {winner.place}
                </span>
                <p className="mb-4 !text-3xl !font-light !leading-none tracking-[-0.03em] !text-white">
                  {winner.name}
                </p>
                <p className="!text-sm !font-medium !leading-relaxed !text-white/80">
                  {winner.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24" aria-labelledby="challenges-heading">
        <div className="container">
          <h2
            id="challenges-heading"
            className="mb-8 text-3xl tracking-tight text-black md:text-4xl"
          >
            Challenge awards
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {challengeWinners.map((winner) => (
              <article key={winner.name} className="card p-6 md:p-7">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  {winner.award}
                </p>
                <h3 className="mb-3 text-2xl tracking-tight text-black">
                  {winner.name}
                </h3>
                <p className="!text-sm !font-medium !leading-relaxed">
                  {winner.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24" aria-labelledby="sponsors-heading">
        <div className="container">
          <div className="section-rule mb-12" />
          <h2
            id="sponsors-heading"
            className="mb-8 text-3xl tracking-tight text-black md:text-4xl"
          >
            Sponsors and partners
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {sponsors.map((sponsor) => (
              <article key={sponsor.name} className="card p-6 md:p-7">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  {sponsor.role}
                </p>
                <h3 className="mb-3 text-2xl tracking-tight text-black">
                  {sponsor.name}
                </h3>
                <p className="!text-sm !font-medium !leading-relaxed">
                  {sponsor.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container">
          <div className="section-rule mb-12" />
          <h2 className="mb-3 text-2xl tracking-tight text-black md:text-3xl">
            Thank you
          </h2>
          <p className="section-intro mb-8 !font-medium !leading-relaxed">
            To every judge, mentor, speaker, and builder who made the weekend
            what it was. Want to build with us? Join the club on Slack.
          </p>
          <a
            href={siteConfig.slackInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            style={ACCENT_BUTTON}
          >
            Join Cal Poly Vibe Coding
            <ArrowUpRight className={arrow} />
          </a>
        </div>
      </section>
    </main>
  );
}
