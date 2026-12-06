"use client";

import { useState } from "react";

type FlowMode = "all" | "design" | "audit";

interface SubsystemNode {
  id: string;
  label: string;
  tag: string;
  summary: string;
  boundary: string;
}

const SUBSYSTEMS: Record<string, SubsystemNode> = {
  factorforge: {
    id: "factorforge",
    label: "FactorForge",
    tag: "01 · COMPUTATION",
    summary:
      "Deterministic CPU-first CDS compiler generating synonymous candidates and structured computational findings under explicit constraints.",
    boundary: "Computational sequence checks only; does not establish biological expression or yield.",
  },
  agentos: {
    id: "agentos",
    label: "AgentOS",
    tag: "02 · CONTROL PLANE",
    summary:
      "Human-supervised workflow layer enforcing intake boundaries, explicit claim approvals, and auditable policy handoffs.",
    boundary: "Governs workflow approvals and logs; does not claim scientific truth or replace computation.",
  },
  validationhub: {
    id: "validationhub",
    label: "ValidationHub",
    tag: "03 · EVIDENCE REGISTRY",
    summary:
      "Stores reviewed computational and prospective experimental records with traceable provenance and applicability boundaries.",
    boundary: "Separates computational scores from independent wet-lab evidence.",
  },
  toolkit: {
    id: "toolkit",
    label: "Evidence Toolkit",
    tag: "CROSS-CUTTING · VERIFIER",
    summary:
      "Checks sequence-free reference bundles across FactorForge, AgentOS, and ValidationHub without exposing private sequences.",
    boundary: "Verifies package integrity and reference consistency; not a biological validator.",
  },
  wetlab: {
    id: "wetlab",
    label: "External Wet-Lab Validation",
    tag: "EXTERNAL BOUNDARY",
    summary:
      "Independent synthesis, cloning, expression, and functional assays performed outside the computational toolchain.",
    boundary: "Required before any biological efficacy or production claim can be promoted.",
  },
};

export default function PlatformArchitectureDiagram() {
  const [flow, setFlow] = useState<FlowMode>("all");
  const [selectedId, setSelectedId] = useState<string>("agentos");

  const active = SUBSYSTEMS[selectedId] ?? SUBSYSTEMS.agentos;
  const designOn = flow === "all" || flow === "design";
  const auditOn = flow === "all" || flow === "audit";

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedId(id);
    }
  };

  return (
    <figure className="mx-auto mt-12 max-w-5xl rounded-3xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/70 sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
            Interactive System Architecture
          </p>
          <h3 className="mt-1 text-base font-extrabold text-slate-950 dark:text-white">
            Eijex Responsibility &amp; Trust Boundaries
          </h3>
        </div>

        <div
          className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-bold dark:border-slate-700 dark:bg-slate-900"
          role="group"
          aria-label="Filter platform handoff trace"
        >
          {(
            [
              ["all", "All handoffs"],
              ["design", "Design flow"],
              ["audit", "Evidence audit"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFlow(key)}
              aria-pressed={flow === key}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                flow === key
                  ? "bg-slate-900 text-white shadow-sm dark:bg-teal-500 dark:text-slate-950"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 900 310"
          role="group"
          aria-label="Interactive Eijex platform architecture showing FactorForge, AgentOS, ValidationHub, Evidence Toolkit, and the external wet-lab validation boundary"
          className="mx-auto w-full min-w-[700px] select-none"
        >
          <defs>
            <marker
              id="eco-arrow-teal"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-teal-600 dark:fill-teal-400" />
            </marker>
            <marker
              id="eco-arrow-violet"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-violet-600 dark:fill-violet-400" />
            </marker>
            <marker
              id="eco-arrow-slate"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-500" />
            </marker>
          </defs>

          {/* Computational Boundary Box */}
          <rect
            x="16"
            y="14"
            width="642"
            height="282"
            rx="18"
            className="fill-white/70 stroke-slate-300 stroke-[1.5] dark:fill-slate-900/40 dark:stroke-slate-800"
            strokeDasharray="6 4"
          />
          <text
            x="34"
            y="36"
            className="fill-slate-500 text-[10px] font-extrabold uppercase tracking-widest dark:fill-slate-400"
          >
            Computational &amp; Governance Boundary (Auditable Software)
          </text>

          {/* Primary Design Flow Arrows */}
          <path
            d="M 206 104 L 246 104"
            fill="none"
            className={`stroke-teal-600 stroke-[2.2] transition-opacity dark:stroke-teal-400 ${
              designOn ? "opacity-100" : "opacity-20"
            }`}
            markerEnd="url(#eco-arrow-teal)"
          />
          <path
            d="M 428 104 L 468 104"
            fill="none"
            className={`stroke-teal-600 stroke-[2.2] transition-opacity dark:stroke-teal-400 ${
              designOn ? "opacity-100" : "opacity-20"
            }`}
            markerEnd="url(#eco-arrow-teal)"
          />

          {/* Audit Arrows to Evidence Toolkit */}
          <path
            d="M 118 154 L 118 228 L 204 228"
            fill="none"
            className={`stroke-violet-600 stroke-[1.8] transition-opacity dark:stroke-violet-400 ${
              auditOn ? "opacity-100" : "opacity-20"
            }`}
            strokeDasharray="4 3"
            markerEnd="url(#eco-arrow-violet)"
          />
          <path
            d="M 338 154 L 338 196"
            fill="none"
            className={`stroke-violet-600 stroke-[1.8] transition-opacity dark:stroke-violet-400 ${
              auditOn ? "opacity-100" : "opacity-20"
            }`}
            strokeDasharray="4 3"
            markerEnd="url(#eco-arrow-violet)"
          />
          <path
            d="M 556 154 L 556 228 L 472 228"
            fill="none"
            className={`stroke-violet-600 stroke-[1.8] transition-opacity dark:stroke-violet-400 ${
              auditOn ? "opacity-100" : "opacity-20"
            }`}
            strokeDasharray="4 3"
            markerEnd="url(#eco-arrow-violet)"
          />

          {/* External Wet-Lab Handoff Arrow */}
          <path
            d="M 642 104 L 692 104"
            fill="none"
            className={`stroke-slate-400 stroke-[2] transition-opacity dark:stroke-slate-500 ${
              designOn ? "opacity-100" : "opacity-30"
            }`}
            strokeDasharray="5 4"
            markerEnd="url(#eco-arrow-slate)"
          />

          {/* Node 1: FactorForge */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "factorforge"}
            onClick={() => setSelectedId("factorforge")}
            onKeyDown={(e) => handleKeyDown(e, "factorforge")}
            className={`cursor-pointer transition-opacity ${designOn || auditOn ? "opacity-100" : "opacity-40"}`}
          >
            <rect
              x="34"
              y="58"
              width="172"
              height="94"
              rx="14"
              className={`fill-teal-50/80 stroke-[2] dark:fill-teal-950/40 ${
                selectedId === "factorforge"
                  ? "stroke-teal-600 dark:stroke-teal-300"
                  : "stroke-teal-300 dark:stroke-teal-800"
              }`}
            />
            <text x="48" y="80" className="fill-teal-700 font-mono text-[10px] font-extrabold dark:fill-teal-300">
              01 · DESIGN
            </text>
            <text x="48" y="102" className="fill-slate-950 text-[15px] font-extrabold dark:fill-white">
              FactorForge
            </text>
            <text x="48" y="122" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
              Deterministic DP core
            </text>
            <text x="48" y="138" className="fill-slate-500 text-[10px] dark:fill-slate-400">
              CDS + constraint findings
            </text>
          </g>

          {/* Node 2: AgentOS */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "agentos"}
            onClick={() => setSelectedId("agentos")}
            onKeyDown={(e) => handleKeyDown(e, "agentos")}
            className="cursor-pointer"
          >
            <rect
              x="250"
              y="58"
              width="178"
              height="94"
              rx="14"
              className={`fill-cyan-50/80 stroke-[2] dark:fill-cyan-950/40 ${
                selectedId === "agentos"
                  ? "stroke-cyan-600 dark:stroke-cyan-300"
                  : "stroke-cyan-300 dark:stroke-cyan-800"
              }`}
            />
            <text x="264" y="80" className="fill-cyan-700 font-mono text-[10px] font-extrabold dark:fill-cyan-300">
              02 · REVIEW
            </text>
            <text x="264" y="102" className="fill-slate-950 text-[15px] font-extrabold dark:fill-white">
              AgentOS
            </text>
            <text x="264" y="122" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
              Human approval gates
            </text>
            <text x="264" y="138" className="fill-slate-500 text-[10px] dark:fill-slate-400">
              Policy · audit · projection
            </text>
          </g>

          {/* Node 3: ValidationHub */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "validationhub"}
            onClick={() => setSelectedId("validationhub")}
            onKeyDown={(e) => handleKeyDown(e, "validationhub")}
            className="cursor-pointer"
          >
            <rect
              x="472"
              y="58"
              width="170"
              height="94"
              rx="14"
              className={`fill-violet-50/80 stroke-[2] dark:fill-violet-950/40 ${
                selectedId === "validationhub"
                  ? "stroke-violet-600 dark:stroke-violet-300"
                  : "stroke-violet-300 dark:stroke-violet-800"
              }`}
            />
            <text x="486" y="80" className="fill-violet-700 font-mono text-[10px] font-extrabold dark:fill-violet-300">
              03 · PRESERVE
            </text>
            <text x="486" y="102" className="fill-slate-950 text-[15px] font-extrabold dark:fill-white">
              ValidationHub
            </text>
            <text x="486" y="122" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
              Structured evidence log
            </text>
            <text x="486" y="138" className="fill-slate-500 text-[10px] dark:fill-slate-400">
              Traceable research records
            </text>
          </g>

          {/* Node 4: Evidence Toolkit */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "toolkit"}
            onClick={() => setSelectedId("toolkit")}
            onKeyDown={(e) => handleKeyDown(e, "toolkit")}
            className={`cursor-pointer transition-opacity ${auditOn ? "opacity-100" : "opacity-35"}`}
          >
            <rect
              x="208"
              y="198"
              width="262"
              height="74"
              rx="14"
              className={`fill-white stroke-[2] dark:fill-slate-900 ${
                selectedId === "toolkit"
                  ? "stroke-violet-600 dark:stroke-violet-400"
                  : "stroke-slate-300 dark:stroke-slate-700"
              }`}
            />
            <text x="224" y="220" className="fill-violet-700 font-mono text-[10px] font-extrabold dark:fill-violet-300">
              SEQUENCE-FREE VERIFICATION
            </text>
            <text x="224" y="241" className="fill-slate-950 text-[14px] font-extrabold dark:fill-white">
              Evidence Toolkit
            </text>
            <text x="224" y="259" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
              Audits reference packages across all 3 stages
            </text>
          </g>

          {/* Node 5: External Wet-Lab Boundary */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "wetlab"}
            onClick={() => setSelectedId("wetlab")}
            onKeyDown={(e) => handleKeyDown(e, "wetlab")}
            className="cursor-pointer"
          >
            <rect
              x="696"
              y="52"
              width="188"
              height="108"
              rx="16"
              className={`fill-amber-50/70 stroke-[2] dark:fill-amber-950/20 ${
                selectedId === "wetlab"
                  ? "stroke-amber-600 dark:stroke-amber-400"
                  : "stroke-amber-300 dark:stroke-amber-800"
              }`}
              strokeDasharray="5 4"
            />
            <text x="712" y="75" className="fill-amber-800 font-mono text-[10px] font-extrabold dark:fill-amber-300">
              EXTERNAL BOUNDARY
            </text>
            <text x="712" y="97" className="fill-slate-950 text-[14px] font-extrabold dark:fill-white">
              Wet-Lab Validation
            </text>
            <text x="712" y="117" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
              Synthesis · Expression
            </text>
            <text x="712" y="133" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
              Separate empirical proof
            </text>
          </g>
        </svg>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-extrabold text-slate-800 dark:bg-slate-800 dark:text-teal-300">
            {active.tag}
          </span>
          <span className="text-sm font-extrabold text-slate-950 dark:text-white">
            {active.label}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            — Click any block to inspect its role &amp; evidence boundary
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {active.summary}
        </p>
        <p className="mt-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          Boundary: {active.boundary}
        </p>
      </div>
    </figure>
  );
}
