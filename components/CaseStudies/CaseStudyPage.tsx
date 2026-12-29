import Image from "next/image";
import Link from "next/link";
import { CLIENTS_DATA } from "@/constants/clients";
import type { CaseStudyData } from "@/constants/case-studies";
import CaseStudyCard from "@/components/CaseStudies/CaseStudyCard";

// Type scale for the page: h2 section titles, h3 subsections, body copy, lists.
const sectionHeading = "mt-16 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl";
const subHeading = "mt-14 text-xl font-semibold leading-snug text-slate-900 md:text-2xl";
const bodyText = "mt-4 text-base leading-7 text-slate-600 md:text-lg md:leading-8";
const listText = "text-base leading-7 text-slate-600 md:text-lg md:leading-8";
const metaLabel = "mb-2 text-base font-semibold text-slate-900 md:text-lg";
const metaValue = "text-base text-slate-600 md:text-lg";

export default function CaseStudyPage({ study }: { study: CaseStudyData }) {
  const client = CLIENTS_DATA.find((c) => c.id === study.clientId);
  const related = CLIENTS_DATA.filter((c) => c.caseStudyUrl && c.id !== study.clientId).slice(0, 3);

  return (
    <div className="bg-white text-slate-900">
      {/* Dark title block: the page's one dark moment */}
      <section className="bg-[#0a0a0a] px-4 pb-16 pt-32 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-[1032px]">
          <span className="block text-base font-medium text-slate-400 md:text-lg">
            Case Studies | {study.name}
          </span>
          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
            {study.headline}
          </h1>
          <div className="mt-6">
            <span className="inline-block rounded-md bg-slate-400 px-3 py-1 text-sm font-medium text-slate-900">
              {study.sector}
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1032px] px-4 pb-16">
        {/* Cover */}
        {client?.coverImage ? (
          <div className="mt-14">
            <Image
              src={client.coverImage}
              alt={`${study.name} case study cover`}
              width={1280}
              height={720}
              className="block h-auto w-full rounded-2xl"
              priority
            />
          </div>
        ) : null}

        {/* Metadata */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {study.metadata.website ? (
            <div>
              <p className={metaLabel}>Client Website</p>
              <Link
                href={study.metadata.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base text-indigo-700 transition-opacity hover:opacity-75 md:text-lg"
              >
                {study.metadata.websiteLabel ?? study.metadata.website} ↗
              </Link>
            </div>
          ) : null}
          <div>
            <p className={metaLabel}>Geography</p>
            <p className={metaValue}>{study.metadata.geography}</p>
          </div>
          <div>
            <p className={metaLabel}>Industry</p>
            <p className={metaValue}>{study.metadata.industry}</p>
          </div>
          <div>
            <p className={metaLabel}>Platform</p>
            <p className={metaValue}>{study.metadata.platform}</p>
          </div>
        </div>

        {/* Challenge */}
        <h2 className={sectionHeading}>{study.challenge.title}</h2>
        {study.challenge.paragraphs.map((p, i) => (
          <p key={i} className={bodyText}>
            {p}
          </p>
        ))}

        {/* Solution */}
        <h2 className={sectionHeading}>{study.solution.title}</h2>
        {study.solution.paragraphs.map((p, i) => (
          <p key={i} className={bodyText}>
            {p}
          </p>
        ))}

        {/* Modules */}
        <h3 className={subHeading}>{study.modulesTitle}</h3>
        <ul className="mt-4 list-disc space-y-6 pl-8">
          {study.modules.map((m) => (
            <li key={m.title} className={listText}>
              <p className="text-lg font-semibold leading-snug text-slate-900 md:text-xl">{m.title}</p>
              <p className="mt-1">{m.desc}</p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                {m.items.map((item) => (
                  <li key={item} className="text-base leading-7 text-slate-600">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        {/* Lifecycle (optional) */}
        {study.lifecycle ? (
          <>
            <h2 className={sectionHeading}>{study.lifecycle.title}</h2>
            <p className={bodyText}>{study.lifecycle.intro}</p>
            <ol className="mt-4 list-decimal space-y-2 pl-8">
              {study.lifecycle.steps.map((step) => (
                <li key={step} className={listText}>
                  {step}
                </li>
              ))}
            </ol>
          </>
        ) : null}

        {/* Outcomes */}
        <h2 className={sectionHeading}>{study.outcomes.title}</h2>
        {study.outcomes.paragraphs.map((p, i) => (
          <p key={i} className={bodyText}>
            {p}
          </p>
        ))}

        {/* Figures: numbers only, no decoration */}
        <dl className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
          {study.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-2 border-t border-slate-200 pt-5">
              <dd className="text-3xl font-semibold leading-tight tabular-nums text-slate-900 md:text-4xl">
                {s.value}
              </dd>
              <dt className="text-base text-slate-600">{s.label}</dt>
            </div>
          ))}
        </dl>

        <h3 className={subHeading}>{study.deliveredTitle}</h3>
        <ul className="mt-4 list-disc space-y-3 pl-8">
          {study.delivered.map((item) => (
            <li key={item} className={listText}>
              {item}
            </li>
          ))}
        </ul>

        {study.implemented && study.implementedTitle ? (
          <>
            <h3 className={subHeading}>{study.implementedTitle}</h3>
            <ul className="mt-4 list-disc space-y-3 pl-8">
              {study.implemented.map((item) => (
                <li key={item} className={listText}>
                  {item}
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {/* Tech stack */}
        <h3 className={subHeading}>Tech Stack</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          {study.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-base text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Mid-page CTA */}
      <section className="bg-[#0a0a0a] px-4 py-24 text-white">
        <div className="mx-auto flex max-w-[1032px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <p className="text-2xl font-semibold leading-snug md:text-3xl">
            Building something similar?
            <br />
            Let&apos;s talk about your operations.
          </p>
          <Link
            href="/contact"
            className="rounded-lg bg-white px-6 py-3 text-base font-medium text-slate-900 transition-opacity hover:opacity-85"
          >
            Let&apos;s talk
          </Link>
        </div>
      </section>

      {/* Relevant case studies */}
      {related.length > 0 ? (
        <section className="mx-auto max-w-[1032px] px-4 py-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
              Relevant Case Studies
            </h2>
            <Link href="/case-studies" className="text-base font-medium text-indigo-700 transition-opacity hover:opacity-75">
              View all
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
            {related.map((c) => (
              <CaseStudyCard key={c.id} client={c} variant="light" />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
