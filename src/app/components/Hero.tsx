import { publicLinks } from "@/app/lib/ecosystem";
import EcosystemLink from "./EcosystemLink";

export default function Hero() {
  return (
    <section
      className="overflow-hidden bg-gradient-to-br from-teal-50 via-slate-50 to-green-50 px-6 py-20 text-center dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950/40 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-5xl font-extrabold leading-[0.98] tracking-[-0.035em] text-slate-950 dark:text-white sm:text-7xl">
          Design sequences.<br />Govern workflows.<br />Preserve evidence.
        </h1>
        <p className="mx-auto mb-9 max-w-[58ch] text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl">
          Open-source research software for reproducible plant CDS design, human-supervised workflow governance, and auditable evidence.
        </p>
        <div className="flex flex-col items-center justify-center gap-4">
          <EcosystemLink
            className="rounded-full bg-teal-600 px-7 py-3.5 text-base font-bold text-white transition-colors duration-200 hover:bg-teal-700"
          >
            Explore the stack ↓
          </EcosystemLink>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a
              href={publicLinks.factorforgeApp}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-slate-300 underline-offset-4 transition-colors duration-200 hover:text-slate-900 dark:decoration-slate-600 dark:hover:text-white"
            >
              Try FactorForge ↗
            </a>
            <a
              href={publicLinks.eijexGitHub}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-slate-300 underline-offset-4 transition-colors duration-200 hover:text-slate-900 dark:decoration-slate-600 dark:hover:text-white"
            >
              View Eijex on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
