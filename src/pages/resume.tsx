import { PaperMeshGradient } from "@/components/paper-design";
import { ArrowLeft, FileText, Globe, Mail, MapPin, Phone } from "lucide-react";
import { Inter, Inter_Tight } from "next/font/google";
import Head from "next/head";
import Link from "next/link";
import React from "react";

const inter = Inter({ subsets: ["latin"], weight: "variable" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: "variable" });

type Role = {
  company: string;
  title: string;
  dates: string;
  location: string;
  bullets: string[];
};

const roles: Role[] = [
  {
    company: "Emburse",
    title: "Senior Web Developer",
    dates: "Jan 2021 – Present",
    location: "Portland, ME",
    bullets: [
      "Own the full lifecycle of a marketing platform — frontend, supporting APIs, CMS, and architecture — partnering with marketing, demand gen, and sales to ship tools and pages for campaigns backed by $1M+ in ad spend.",
      "Proposed and led the migration from a legacy monolith to Next.js + TypeScript + Sanity on Vercel, cutting annual fixed costs by 25% and eliminating major technical debt; designed the new architecture and directed a team of 3 engineers through the rebuild.",
      "Leading the consolidation of 7 acquired product sites into a single unified corporate platform, improving UX, consistency, and maintainability.",
      "Build reusable CMS components and campaign landing pages from design-agency handoffs and lightweight briefs, balancing brand consistency with limited design resources.",
      "Iterate on landing pages and search visibility with marketing partners; support Google Tag Manager, Analytics, Search Console, and marketing platform integrations.",
      "Build with AI coding agents every day — driving them with written specs and context across planning, implementation, and code review, then holding quality, security, and testing gates before anything ships.",
      "Established reusable, type-safe component libraries and CI/CD on GitHub, with peer code review and performance budgets to keep releases fast and safe.",
    ],
  },
  {
    company: "Panolam Surface Systems",
    title: "Software Engineer",
    dates: "May 2019 – Apr 2020",
    location: "Auburn, ME",
    bullets: [
      "Sole full-stack developer of a production audit system in object-oriented C#/.NET and SQL Server — modeled a normalized, domain-driven database and a plant-wide, multi-user desktop GUI, eliminating manual audits across 2,000+ products.",
      "Analyzed the production chain and built C#/.NET desktop utilities to automate workflows — PDF barcode generators, network crawlers, and document parsers — delivered under an agile cycle.",
    ],
  },
  {
    company: "Shads Advertising",
    title: "Web Store Manager",
    dates: "Oct 2015 – Oct 2018",
    location: "Auburn, ME",
    bullets: [
      "Launched 8 client-facing Shopify web stores with integrated Authorize.net payments.",
      "Managed timelines, artwork, proofs, and vendor POs to meet event-driven deadlines.",
    ],
  },
];

const skillGroups: { label: string; items: string }[] = [
  {
    label: "Frontend",
    items: "React, Next.js, TypeScript, Tailwind CSS, SCSS, Framer Motion",
  },
  {
    label: "Backend & Data",
    items: "C# / .NET, SQL, Node.js, REST APIs, API design, Sanity.io, Vercel",
  },
  {
    label: "Marketing & Growth",
    items:
      "SEO/AEO-aware content, Google Search Console, conversion-focused iteration, campaign landing pages, marketing analytics",
  },
  {
    label: "Practice",
    items:
      "AI-augmented development, workflow automation, CI/CD (GitHub), code review, automated testing, Agile / Scrum, legacy modernization",
  },
  {
    label: "Languages",
    items:
      "C#, SQL, JavaScript (ES6+), TypeScript, HTML, CSS, Visual Basic, Batch",
  },
];

const contact = [
  {
    icon: Mail,
    label: "isweymouth@gmail.com",
    href: "mailto:isweymouth@gmail.com",
  },
  { icon: Phone, label: "207-577-7318", href: "tel:2075777318" },
  { icon: Globe, label: "weymouth.dev", href: "https://weymouth.dev" },
  { icon: MapPin, label: "Livermore, ME", href: null },
];

export default function Resume() {
  return (
    <>
      <Head>
        <title>Résumé — Isaac Weymouth</title>
        <meta
          name="description"
          content="Isaac Weymouth — self-directed marketing web developer building SEO/AEO-aware experiences, conversion-focused landing pages, scalable CMS components, and workflow automations."
        />
        <style>
          {`
            :root {
              --font-inter: ${inter.style.fontFamily};
              --font-inter-tight: ${interTight.style.fontFamily};
            }
          `}
        </style>
      </Head>
      <main className="gradient-background relative flex min-h-screen max-w-[100vw] flex-col items-center bg-[#01223B] px-2 py-4 font-sans text-white antialiased lg:p-8">
        <PaperMeshGradient />

        <article className="z-10 w-full max-w-4xl">
          <div className="mb-4 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-auto w-4" /> Back to portfolio
            </Link>
            <Link
              href="/Resume-Isaac-Weymouth.pdf"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-fin-cream bg-fin-cream/10 px-3 py-1 text-sm font-medium text-fin-cream transition-all hover:bg-fin-cream/15 hover:brightness-125"
            >
              <FileText className="h-auto w-4" /> Download PDF
            </Link>
          </div>

          <div className="glass-border rounded-lg bg-fin-blue/50 p-8 backdrop-blur-3xl lg:p-12">
            {/* Header */}
            <header className="mb-10">
              <h1 className="mb-3 font-interTight text-5xl font-normal lg:text-6xl">
                Isaac Weymouth
              </h1>
              <p className="mb-5 text-balance text-lg font-light text-white/80">
                Self-directed web developer building{" "}
                <span className="font-medium text-white">
                  search-aware marketing experiences
                </span>
                , conversion-focused pages, and practical workflow automations —
                with AI-assisted development and quality checks from idea to
                release.
              </p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
                {contact.map(({ icon: Icon, label, href }) => (
                  <li key={label} className="inline-flex items-center gap-2">
                    <Icon className="h-auto w-4 text-fin-orange" />
                    {href ? (
                      <a
                        className="transition-colors hover:text-white"
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                      >
                        {label}
                      </a>
                    ) : (
                      <span>{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </header>

            {/* Experience */}
            <Section title="Experience">
              <div className="flex flex-col gap-10">
                {roles.map((role) => (
                  <div key={`${role.company}-${role.dates}`}>
                    <div className="mb-2 flex items-center">
                      <span className="min-w-max font-interTight text-xs uppercase tracking-wide text-fin-cream">
                        {role.dates}
                      </span>
                      <span className="ml-3 block h-px flex-grow bg-gradient-to-l from-white/20 via-white/50 to-white/80" />
                    </div>
                    <h3 className="font-interTight text-2xl font-medium lg:text-3xl">
                      {role.title}
                    </h3>
                    <p className="mb-4 text-white/80">
                      <span className="text-white">{role.company}</span>
                      <span className="mx-2 text-white/40">•</span>
                      {role.location}
                    </p>
                    <ul className="flex list-disc flex-col gap-2.5 pl-5 text-[15px] leading-relaxed text-white/80 marker:text-fin-orange">
                      {role.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            {/* Skills */}
            <Section title="Skills">
              <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {skillGroups.map((group) => (
                  <div key={group.label}>
                    <dt className="mb-1 font-interTight font-medium text-white">
                      {group.label}
                    </dt>
                    <dd className="text-[15px] leading-relaxed text-white/75">
                      {group.items}
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>

            {/* Education */}
            <Section title="Education" last>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-interTight text-xl font-medium">
                    University of Maine
                  </h3>
                  <p className="text-white/75">
                    Bachelor&rsquo;s Degree in Business Management
                  </p>
                </div>
                <span className="text-xs uppercase tracking-wide text-fin-cream">
                  2014
                </span>
              </div>
            </Section>
          </div>
        </article>
      </main>
    </>
  );
}

function Section({
  title,
  children,
  last,
}: {
  title: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <section className={last ? "" : "mb-12"}>
      <h2 className="mb-5 font-interTight text-sm uppercase tracking-[0.2em] text-fin-orange">
        {title}
      </h2>
      {children}
    </section>
  );
}
