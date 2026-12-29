import Image from "next/image";
import Link from "next/link";
import { CLIENTS_DATA } from "@/constants/clients";
import type { CaseStudyData } from "@/constants/case-studies";
import CaseStudyCard from "@/components/CaseStudies/CaseStudyCard";

const sectionHeading = "mt-14 text-[32px] font-semibold leading-[1.45] text-[#0a0a0a] max-[991px]:text-[26px]";
const bodyText = "mt-4 text-[20px] leading-[1.71] text-[#35373a] max-[991px]:text-[17px]";

export default function CaseStudyPage({ study }: { study: CaseStudyData }) {
  const client = CLIENTS_DATA.find((c) => c.id === study.clientId);
  const related = CLIENTS_DATA.filter((c) => c.caseStudyUrl && c.id !== study.clientId).slice(0, 3);

  return (
    <div className="bg-white font-sans text-[#212529]">
      {/* Dark title block */}
      <section className="bg-[#0a0a0a] px-4 pb-[72px] pt-[152px]">
        <div className="mx-auto max-w-[1032px]">
          <span className="block text-[20px] font-medium leading-none text-[#9ba5b7]">
            Case Studies | {study.name}
          </span>
          <h1 className="mt-[-10px] text-[30px] font-semibold leading-[1.28] tracking-[-0.4px] text-white md:text-[40px]">
            {study.headline}
          </h1>
          <div className="mt-6">
            <span className="mr-3 inline-block rounded-[24px] bg-[#9ba5b7] px-[15px] py-[5px] text-sm leading-[1.3] tracking-[0.224px] text-[#181818]">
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
              className="block h-auto w-full rounded-[16px]"
              priority
            />
          </div>
        ) : null}

        {/* Metadata */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {study.metadata.website ? (
            <div>
              <p className="mb-2 text-[22px] font-semibold leading-[1.45]">Client Website</p>
              <Link
                href={study.metadata.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[18px] text-[#0b5ed7] transition-opacity hover:opacity-75"
              >
                {study.metadata.websiteLabel ?? study.metadata.website} ↗
              </Link>
            </div>
          ) : null}
          <div>
            <p className="mb-2 text-[22px] font-semibold leading-[1.45]">Geography</p>
            <p className="text-[18px] text-[#35373a]">{study.metadata.geography}</p>
          </div>
          <div>
            <p className="mb-2 text-[22px] font-semibold leading-[1.45]">Industry</p>
            <p className="text-[18px] text-[#35373a]">{study.metadata.industry}</p>
          </div>
          <div>
            <p className="mb-2 text-[22px] font-semibold leading-[1.45]">Platform</p>
            <p className="text-[18px] text-[#35373a]">{study.metadata.platform}</p>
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
        <h3 className="mt-14 text-[26px] font-semibold leading-[1.45] text-[#0a0a0a] max-[991px]:text-[22px]">
          {study.modulesTitle}
        </h3>
        <ul className="mt-4 list-disc space-y-6 pl-[30px]">
          {study.modules.map((m) => (
            <li key={m.title} className="text-[#35373a]">
              <p className="text-[20px] font-semibold leading-[1.5] text-[#0a0a0a]">{m.title}</p>
              <p className="mt-1 text-[18px] leading-[1.71]">{m.desc}</p>
              <ul className="mt-2 list-disc space-y-1 pl-[24px]">
                {m.items.map((item) => (
                  <li key={item} className="text-[17px] leading-[1.6]">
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
            <ol className="mt-4 list-decimal space-y-2 pl-[30px]">
              {study.lifecycle.steps.map((step) => (
                <li key={step} className="text-[20px] leading-[1.71] text-[#35373a]">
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

        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
          {study.stats.map((s) => (
            <div key={s.label} className="border-t border-[#e0e0e0] pt-5">
              <p className="text-[36px] font-semibold leading-[1.2] text-[#0a0a0a]">{s.value}</p>
              <p className="mt-2 text-[16px] text-[#35373a]">{s.label}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-14 text-[26px] font-semibold leading-[1.45] text-[#0a0a0a] max-[991px]:text-[22px]">
          {study.deliveredTitle}
        </h3>
        <ul className="mt-4 list-disc space-y-3 pl-[30px]">
          {study.delivered.map((item) => (
            <li key={item} className="text-[20px] leading-[1.71] text-[#35373a] max-[991px]:text-[17px]">
              {item}
            </li>
          ))}
        </ul>

        {study.implemented && study.implementedTitle ? (
          <>
            <h3 className="mt-14 text-[26px] font-semibold leading-[1.45] text-[#0a0a0a] max-[991px]:text-[22px]">
              {study.implementedTitle}
            </h3>
            <ul className="mt-4 list-disc space-y-3 pl-[30px]">
              {study.implemented.map((item) => (
                <li key={item} className="text-[20px] leading-[1.71] text-[#35373a] max-[991px]:text-[17px]">
                  {item}
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {/* Tech stack */}
        <h3 className="mt-14 text-[26px] font-semibold leading-[1.45] text-[#0a0a0a] max-[991px]:text-[22px]">
          Tech Stack
        </h3>
        <div className="mt-4 flex flex-wrap gap-3">
          {study.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-[8px] border border-[#dee2e6] bg-[#f8f9fa] px-4 py-2 text-[16px] text-[#343a40]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Mid-page CTA */}
      <section className="bg-[#0b0a0a] px-4 py-[100px] text-white">
        <div className="mx-auto flex max-w-[1032px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <p className="text-[32px] font-semibold leading-[1.4] max-[991px]:text-[26px]">
            Building something similar?
            <br />
            Let&apos;s talk about your operations.
          </p>
          <Link
            href="/contact"
            className="rounded-[8px] bg-white px-6 py-3 text-[16px] font-medium text-[#0b0a0a] transition-opacity hover:opacity-85"
          >
            Let&apos;s talk
          </Link>
        </div>
      </section>

      {/* Relevant case studies */}
      {related.length > 0 ? (
        <section className="mx-auto max-w-[1032px] px-4 py-20">
          <div className="flex items-end justify-between">
            <h2 className="text-[32px] font-semibold leading-[1.45] text-[#0a0a0a] max-[991px]:text-[26px]">
              Relevant Case Studies
            </h2>
            <Link href="/case-studies" className="text-[16px] font-medium text-[#0b5ed7] hover:opacity-75">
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
