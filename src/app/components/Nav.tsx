import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import EcosystemLink from "./EcosystemLink";
import NavActiveLink from "./NavActiveLink";
import { publicLinks } from "@/app/lib/ecosystem";

export default function Nav() {
  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center gap-4">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-teal-500 to-green-900 bg-clip-text text-transparent dark:from-teal-300 dark:to-emerald-500 whitespace-nowrap"
        >
          eijex
        </Link>
        <div className="flex items-center gap-3 sm:gap-4 text-sm text-slate-500 dark:text-slate-400">
          <div className="hidden items-center gap-4 whitespace-nowrap lg:flex">
            <NavActiveLink href="/about">About</NavActiveLink>
            <EcosystemLink className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Stack
            </EcosystemLink>
            <NavActiveLink href="/products">Products</NavActiveLink>
            <NavActiveLink href="/papers">Papers</NavActiveLink>
            <NavActiveLink href="/factorforge">FactorForge</NavActiveLink>
            <NavActiveLink href="/slm">SLM Lab</NavActiveLink>
            <NavActiveLink href="/agentos">AgentOS</NavActiveLink>
            <NavActiveLink href="/validationhub">ValidationHub</NavActiveLink>
            <NavActiveLink href="/evidence-toolkit">Evidence</NavActiveLink>
            <NavActiveLink href="/research-notes">Notes</NavActiveLink>
          </div>
          <a
            href={publicLinks.eijexGitHub}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 dark:hover:text-white transition-colors hidden lg:block"
          >
            GitHub
          </a>
          <details className="group relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500">
              Menu <span aria-hidden="true">▾</span>
            </summary>
            <div className="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">
              <NavActiveLink href="/about" mobile>
                About Eijex
              </NavActiveLink>
              <EcosystemLink className="block rounded-lg px-3 py-2.5 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
                Stack
              </EcosystemLink>
              <NavActiveLink href="/products" mobile>
                Products & versions
              </NavActiveLink>
              <NavActiveLink href="/papers" mobile>
                Papers &amp; Preprints
              </NavActiveLink>
              <div className="my-1 border-t border-slate-200 dark:border-slate-700" />
              <NavActiveLink href="/factorforge" mobile>
                FactorForge
              </NavActiveLink>
              <NavActiveLink href="/slm" mobile>
                FactorForge SLM Lab
              </NavActiveLink>
              <NavActiveLink href="/agentos" mobile>
                AgentOS
              </NavActiveLink>
              <NavActiveLink href="/validationhub" mobile>
                ValidationHub
              </NavActiveLink>
              <NavActiveLink href="/evidence-toolkit" mobile>
                Evidence Toolkit
              </NavActiveLink>
              <NavActiveLink href="/research-notes" mobile>
                Research Notes
              </NavActiveLink>
              <a
                href={publicLinks.mcpService}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg px-3 py-2.5 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Eijex MCP ↗
              </a>
            </div>
          </details>
          <ThemeToggle />
          <a
            href={publicLinks.factorforgeApp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-3 sm:px-4 py-2 rounded-full text-xs font-semibold hover:bg-slate-700 dark:hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            <span className="hidden sm:inline">Try FactorForge </span>
            <span className="sm:hidden">Try </span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
