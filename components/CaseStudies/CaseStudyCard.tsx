import Image from "next/image";
import Link from "next/link";
import type { ClientData } from "@/constants/clients";

interface CaseStudyCardProps {
  client: ClientData;
  variant?: "dark" | "light";
}

export default function CaseStudyCard({ client, variant = "dark" }: CaseStudyCardProps) {
  const isDark = variant === "dark";

  return (
    <Link href={client.caseStudyUrl ?? "#"} className="group block">
      <div className="relative">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[10px] bg-[#545f71]/50">
          {client.coverImage ? (
            <Image
              src={client.coverImage}
              alt={`${client.name} case study cover`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          ) : null}
        </div>
        <span className="absolute left-[30px] top-[10px] rounded-[30px] bg-[#545f71] px-5 py-[7px] text-xs leading-[1.4] tracking-[0.01em] text-white">
          {client.filterTags.slice(0, 3).join("/")}
        </span>
      </div>
      <h2
        className={`mt-5 text-[24px] font-semibold leading-[1.3] tracking-[-0.24px] transition-opacity group-hover:opacity-80 ${
          isDark ? "text-white" : "text-[#0a0a0a]"
        }`}
      >
        {client.name}
      </h2>
      <p className={`mt-2 text-[16px] leading-[1.6] ${isDark ? "text-[#9ba5b7]" : "text-[#35373a]"}`}>
        {client.description}
      </p>
    </Link>
  );
}
