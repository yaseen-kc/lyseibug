"use client";

import { useMemo, useState } from "react";
import { CLIENTS_DATA, FILTER_TABS, type FilterTab } from "@/constants/clients";
import CaseStudyCard from "@/components/CaseStudies/CaseStudyCard";

export default function CaseStudiesIndex() {
  const [active, setActive] = useState<FilterTab>("All");

  const studies = useMemo(
    () =>
      CLIENTS_DATA.filter(
        (c) => c.caseStudyUrl && (active === "All" || c.filterTags.includes(active))
      ),
    [active]
  );

  return (
    <div className="min-h-screen bg-[#0b0a0a] font-sans text-white">
      <section className="px-4 pb-[72px] pt-[152px]">
        <div className="mx-auto max-w-[1032px]">
          <h1 className="text-[40px] font-semibold leading-[1.28] tracking-[-0.4px] max-[991px]:text-[32px]">
            Case studies
          </h1>
          <p className="mt-4 text-[20px] leading-[1.71] text-[#9ba5b7] max-[991px]:text-[18px]">
            Success stories from our product development hub.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1032px] px-4 pb-24">
        <ul className="flex flex-wrap gap-x-0 pb-4">
          {FILTER_TABS.map((tab) => {
            const isActive = tab === active;
            return (
              <li key={tab}>
                <button
                  type="button"
                  onClick={() => setActive(tab)}
                  aria-pressed={isActive}
                  className={`my-[6px] mr-[10px] block cursor-pointer rounded-[32px] border px-[15px] py-[7px] text-[14px] font-medium leading-[1.42] transition-colors ${
                    isActive
                      ? "border-white bg-white text-[#0b0a0a]"
                      : "border-[#545f71] bg-[#0b0a0a] text-[#9ba5b7] hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {studies.map((client) => (
            <CaseStudyCard key={client.id} client={client} variant="dark" />
          ))}
        </div>

        {studies.length === 0 && (
          <p className="mt-16 text-center text-[#9ba5b7]">No case studies in this category yet.</p>
        )}
      </section>
    </div>
  );
}
