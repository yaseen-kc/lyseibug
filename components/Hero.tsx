import { HERO_CONTENT } from "@/constants/home";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt } from "@fortawesome/free-solid-svg-icons";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-gray-200/60 bg-white"
    >
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:py-32">
        {/* Top center pill */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-indigo-700">
            <FontAwesomeIcon icon={faBolt} className="h-4 w-4" />
            <span>{HERO_CONTENT.tagline}</span>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center">
          <h1 className="mx-auto max-w-5xl text-4xl font-bold tracking-tight text-indigo-950 sm:text-5xl md:text-6xl lg:text-7xl">
            {HERO_CONTENT.headline.pre}{" "}
            <span className="text-indigo-700">
              {HERO_CONTENT.headline.highlight}
            </span>{" "}
            {HERO_CONTENT.headline.post}
            <br className="hidden sm:block" /> {HERO_CONTENT.headline.line2}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
            {HERO_CONTENT.description}
          </p>

          {/* CTAs */}
          <div className="mt-10 hidden items-center justify-center gap-4 md:flex">
            <a
              href={HERO_CONTENT.ctas.primary.href}
              className="rounded-lg bg-indigo-900 px-8 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 md:text-lg"
            >
              {HERO_CONTENT.ctas.primary.label}
            </a>
            <a
              href={HERO_CONTENT.ctas.secondary.href}
              className="rounded-lg border border-indigo-900 px-8 py-4 text-base font-semibold text-indigo-900 transition-colors hover:bg-indigo-50 md:text-lg"
            >
              {HERO_CONTENT.ctas.secondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
