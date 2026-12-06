"use client";

import { useState } from "react";

type LaneFilter = "all" | "production" | "exploratory";

interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  badge: string;
  lane: "shared" | "production" | "exploratory" | "boundary";
  role: string;
  contract: string;
}

const NODES: Record<string, ArchNode> = {
  input: {
    id: "input",
    label: "Protein & Policy Input",
    sublabel: "Amino acid sequence · Host · SOP",
    badge: "INPUT",
    lane: "shared",
    role: "Accepts target protein sequence, host codon reference identity, and versioned laboratory policy profile.",
    contract: "Amino-acid identity is locked across all synonymous search paths.",
  },
  dp1: {
    id: "dp1",
    label: "1DP Baseline (DP v2)",
    sublabel: "CPU-first exact dynamic programming",
    badge: "PRODUCTION",
    lane: "production",
    role: "Deterministic sequence-only CDS compiler maximizing host-relative codon adaptation inside exact hard constraints.",
    contract: "Same input + policy always emits the exact same CDS payload.",
  },
  dp3: {
    id: "dp3",
    label: "3DP Structure-Conditioned",
    sublabel: "Experimental PDB/mmCIF positions",
    badge: "EXPERIMENTAL",
    lane: "production",
    role: "Conditions synonymous codon choices on reviewed protein structural positions and returns a paired comparison against 1DP.",
    contract: "Returns both candidates without automatically selecting a biological winner.",
  },
  sllm: {
    id: "sllm",
    label: "Constrained sLLM + Rescue",
    sublabel: "Learned prior · Suffix DP rescue",
    badge: "EXPLORATORY",
    lane: "exploratory",
    role: "Feature-gated neural proposer constrained by automaton and translation masks, with prefix-conditioned partial-DP suffix rescue.",
    contract: "Isolated non-deterministic exploration; never bypasses hard-constraint validation.",
  },
  gate: {
    id: "gate",
    label: "Hard-Constraint Gate",
    sublabel: "Global GC · Type IIS · ≥6-nt Homopolymer · 5′ 45-nt",
    badge: "HARD",
    lane: "shared",
    role: "Deterministic finite-state automaton enforcing global GC bounds, BsaI/BsmBI/BpiI cleanliness, homopolymer caps, and 5′ initiation composition.",
    contract: "Zero-violation admissibility filter shared across Production and Exploratory lanes.",
  },
  eval: {
    id: "eval",
    label: "Independent Evaluation",
    sublabel: "ViennaRNA 5′ MFE · 50-bp GC · CAI",
    badge: "INDEPENDENTLY_EVALUATED",
    lane: "shared",
    role: "Post-generation computational characterization computed independently of the search objective.",
    contract: "Computational metrics only; does not establish expression, yield, or synthesis acceptance.",
  },
  provenance: {
    id: "provenance",
    label: "Auditable Payload & Review",
    sublabel: "generator · lane · SOP findings · SHA-256",
    badge: "PROVENANCE",
    lane: "boundary",
    role: "Exports structured JSON, GenBank/FASTA, and separated findings vs. laboratory policy provenance for human review or ValidationHub recording.",
    contract: "Wet-lab biological validation remains a separate external step.",
  },
};

export default function FactorForgeArchitectureDiagram() {
  const [trace, setTrace] = useState<LaneFilter>("all");
  const [selectedId, setSelectedId] = useState<string>("gate");

  const activeNode = NODES[selectedId] ?? NODES.gate;

  const isProdActive = trace === "all" || trace === "production";
  const isExpActive = trace === "all" || trace === "exploratory";

  const nodeClass = (id: string, active: boolean) => {
    const selected = selectedId === id;
    return [
      "cursor-pointer transition-opacity duration-200",
      active ? "opacity-100" : "opacity-30",
      selected ? "drop-shadow-md" : "",
    ].join(" ");
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedId(id);
    }
  };

  return (
    <figure className="mt-10 rounded-3xl border border-slate-200 bg-slate-50/90 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/70 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
            Interactive Architecture · FactorForge Core
          </p>
          <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
            Deterministic Compilation &amp; Exploratory Lane Boundary
          </h3>
        </div>

        <div
          className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-bold dark:border-slate-700 dark:bg-slate-900"
          role="group"
          aria-label="Filter architecture flow trace"
        >
          {(
            [
              ["all", "All paths"],
              ["production", "Production DP"],
              ["exploratory", "Exploratory ML"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTrace(key)}
              aria-pressed={trace === key}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                trace === key
                  ? "bg-teal-600 text-white shadow-sm dark:bg-teal-500 dark:text-slate-950"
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
          viewBox="0 0 920 390"
          role="group"
          aria-label="FactorForge interactive architecture diagram separating deterministic Production DP lanes and Exploratory ML lanes before the shared Hard-Constraint Gate, Independent Evaluation, and Auditable Payload"
          className="mx-auto w-full min-w-[740px] select-none"
        >
          <defs>
            <marker
              id="ff-arrow-teal"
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
              id="ff-arrow-purple"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-purple-600 dark:fill-purple-400" />
            </marker>
            <marker
              id="ff-arrow-slate"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-500 dark:fill-slate-400" />
            </marker>
          </defs>

          {/* Lane Boundary Containers */}
          <rect
            x="230"
            y="14"
            width="244"
            height="214"
            rx="16"
            className={`fill-teal-50/60 stroke-teal-300/90 stroke-[1.5] transition-opacity dark:fill-teal-950/20 dark:stroke-teal-800 ${
              isProdActive ? "opacity-100" : "opacity-30"
            }`}
            strokeDasharray="5 4"
          />
          <text
            x="246"
            y="34"
            className="fill-teal-800 text-[10px] font-extrabold uppercase tracking-widest dark:fill-teal-300"
          >
            Production Lane (Deterministic)
          </text>

          <rect
            x="230"
            y="246"
            width="244"
            height="122"
            rx="16"
            className={`fill-purple-50/60 stroke-purple-300/90 stroke-[1.5] transition-opacity dark:fill-purple-950/20 dark:stroke-purple-800 ${
              isExpActive ? "opacity-100" : "opacity-30"
            }`}
            strokeDasharray="5 4"
          />
          <text
            x="246"
            y="266"
            className="fill-purple-800 text-[10px] font-extrabold uppercase tracking-widest dark:fill-purple-300"
          >
            Exploratory Lab (ML)
          </text>

          {/* Edges: Input -> Lanes */}
          <path
            d="M 192 175 C 216 175, 214 96, 246 96"
            fill="none"
            className={`stroke-teal-600 stroke-[2] transition-opacity dark:stroke-teal-400 ${
              isProdActive ? "opacity-100" : "opacity-20"
            }`}
            markerEnd="url(#ff-arrow-teal)"
          />
          <path
            d="M 192 185 C 214 185, 214 176, 246 176"
            fill="none"
            className={`stroke-teal-600 stroke-[1.8] transition-opacity dark:stroke-teal-400 ${
              isProdActive ? "opacity-90" : "opacity-20"
            }`}
            strokeDasharray="4 3"
            markerEnd="url(#ff-arrow-teal)"
          />
          <path
            d="M 192 195 C 218 195, 212 316, 246 316"
            fill="none"
            className={`stroke-purple-600 stroke-[2] transition-opacity dark:stroke-purple-400 ${
              isExpActive ? "opacity-100" : "opacity-20"
            }`}
            markerEnd="url(#ff-arrow-purple)"
          />

          {/* Edges: Lanes -> Hard Gate */}
          <path
            d="M 458 96 C 488 96, 488 168, 514 168"
            fill="none"
            className={`stroke-teal-600 stroke-[2] transition-opacity dark:stroke-teal-400 ${
              isProdActive ? "opacity-100" : "opacity-20"
            }`}
            markerEnd="url(#ff-arrow-teal)"
          />
          <path
            d="M 458 176 L 514 176"
            fill="none"
            className={`stroke-teal-600 stroke-[1.8] transition-opacity dark:stroke-teal-400 ${
              isProdActive ? "opacity-90" : "opacity-20"
            }`}
            strokeDasharray="4 3"
            markerEnd="url(#ff-arrow-teal)"
          />
          <path
            d="M 458 316 C 492 316, 488 188, 514 188"
            fill="none"
            className={`stroke-purple-600 stroke-[2] transition-opacity dark:stroke-purple-400 ${
              isExpActive ? "opacity-100" : "opacity-20"
            }`}
            markerEnd="url(#ff-arrow-purple)"
          />

          {/* Edges: Gate -> Eval -> Provenance */}
          <path
            d="M 692 178 L 722 178"
            fill="none"
            className="stroke-slate-500 stroke-[2] dark:stroke-slate-400"
            markerEnd="url(#ff-arrow-slate)"
          />
          <path
            d="M 812 224 L 812 270"
            fill="none"
            className="stroke-slate-500 stroke-[2] dark:stroke-slate-400"
            markerEnd="url(#ff-arrow-slate)"
          />

          {/* Node: Input */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "input"}
            onClick={() => setSelectedId("input")}
            onKeyDown={(e) => handleKeyDown(e, "input")}
            className={nodeClass("input", true)}
          >
            <rect
              x="18"
              y="138"
              width="174"
              height="82"
              rx="12"
              className={`fill-white stroke-[2] dark:fill-slate-900 ${
                selectedId === "input"
                  ? "stroke-teal-600 dark:stroke-teal-400"
                  : "stroke-slate-300 dark:stroke-slate-700"
              }`}
            />
            <text x="32" y="160" className="fill-slate-500 font-mono text-[10px] font-bold dark:fill-slate-400">
              INPUT
            </text>
            <text x="32" y="180" className="fill-slate-900 text-[13px] font-extrabold dark:fill-white">
              Protein &amp; Policy
            </text>
            <text x="32" y="199" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
              AA sequence · Host · SOP
            </text>
          </g>

          {/* Node: 1DP */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "dp1"}
            onClick={() => setSelectedId("dp1")}
            onKeyDown={(e) => handleKeyDown(e, "dp1")}
            className={nodeClass("dp1", isProdActive)}
          >
            <rect
              x="248"
              y="52"
              width="210"
              height="74"
              rx="12"
              className={`fill-white stroke-[2] dark:fill-slate-900 ${
                selectedId === "dp1"
                  ? "stroke-teal-600 dark:stroke-teal-400"
                  : "stroke-teal-300 dark:stroke-teal-800"
              }`}
            />
            <text x="262" y="73" className="fill-teal-700 font-mono text-[10px] font-bold dark:fill-teal-300">
              DEFAULT · DP v2
            </text>
            <text x="262" y="93" className="fill-slate-900 text-[13px] font-extrabold dark:fill-white">
              1DP Exact Baseline
            </text>
            <text x="262" y="111" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
              CPU-first exact CAI + GC search
            </text>
          </g>

          {/* Node: 3DP */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "dp3"}
            onClick={() => setSelectedId("dp3")}
            onKeyDown={(e) => handleKeyDown(e, "dp3")}
            className={nodeClass("dp3", isProdActive)}
          >
            <rect
              x="248"
              y="140"
              width="210"
              height="74"
              rx="12"
              className={`fill-white stroke-[2] dark:fill-slate-900 ${
                selectedId === "dp3"
                  ? "stroke-teal-600 dark:stroke-teal-400"
                  : "stroke-teal-300/80 dark:stroke-teal-800"
              }`}
            />
            <text x="262" y="161" className="fill-teal-700 font-mono text-[10px] font-bold dark:fill-teal-300">
              EXPERIMENTAL
            </text>
            <text x="262" y="181" className="fill-slate-900 text-[13px] font-extrabold dark:fill-white">
              3DP Structure-Aware
            </text>
            <text x="262" y="199" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
              Reviewed PDB/mmCIF positions
            </text>
          </g>

          {/* Node: sLLM */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "sllm"}
            onClick={() => setSelectedId("sllm")}
            onKeyDown={(e) => handleKeyDown(e, "sllm")}
            className={nodeClass("sllm", isExpActive)}
          >
            <rect
              x="248"
              y="280"
              width="210"
              height="74"
              rx="12"
              className={`fill-white stroke-[2] dark:fill-slate-900 ${
                selectedId === "sllm"
                  ? "stroke-purple-600 dark:stroke-purple-400"
                  : "stroke-purple-300 dark:stroke-purple-800"
              }`}
            />
            <text x="262" y="301" className="fill-purple-700 font-mono text-[10px] font-bold dark:fill-purple-300">
              ISOLATED · FEATURE-GATED
            </text>
            <text x="262" y="321" className="fill-slate-900 text-[13px] font-extrabold dark:fill-white">
              Constrained sLLM + Rescue
            </text>
            <text x="262" y="339" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
              Automaton mask · Partial-DP suffix
            </text>
          </g>

          {/* Node: Shared Hard-Constraint Gate */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "gate"}
            onClick={() => setSelectedId("gate")}
            onKeyDown={(e) => handleKeyDown(e, "gate")}
            className={nodeClass("gate", true)}
          >
            <rect
              x="516"
              y="124"
              width="176"
              height="108"
              rx="14"
              className={`fill-teal-50 stroke-[2.2] dark:fill-teal-950/50 ${
                selectedId === "gate"
                  ? "stroke-teal-600 dark:stroke-teal-300"
                  : "stroke-teal-500/70 dark:stroke-teal-700"
              }`}
            />
            <text x="530" y="147" className="fill-teal-700 font-mono text-[10px] font-extrabold dark:fill-teal-300">
              SHARED HARD GATE
            </text>
            <text x="530" y="168" className="fill-slate-900 text-[13px] font-extrabold dark:fill-white">
              Constraint Automaton
            </text>
            <text x="530" y="188" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
              • Global GC &amp; 5′ 45-nt guard
            </text>
            <text x="530" y="204" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
              • BsaI / BsmBI / BpiI = 0
            </text>
            <text x="530" y="220" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
              • Homopolymers ≥ 6 nt = 0
            </text>
          </g>

          {/* Node: Independent Evaluation */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "eval"}
            onClick={() => setSelectedId("eval")}
            onKeyDown={(e) => handleKeyDown(e, "eval")}
            className={nodeClass("eval", true)}
          >
            <rect
              x="724"
              y="132"
              width="178"
              height="92"
              rx="12"
              className={`fill-white stroke-[2] dark:fill-slate-900 ${
                selectedId === "eval"
                  ? "stroke-cyan-600 dark:stroke-cyan-400"
                  : "stroke-slate-300 dark:stroke-slate-700"
              }`}
            />
            <text x="738" y="153" className="fill-cyan-700 font-mono text-[9.5px] font-bold dark:fill-cyan-300">
              INDEPENDENTLY_EVALUATED
            </text>
            <text x="738" y="173" className="fill-slate-900 text-[13px] font-extrabold dark:fill-white">
              Post-Gen Metrics
            </text>
            <text x="738" y="192" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
              ViennaRNA 5′ MFE · CAI
            </text>
            <text x="738" y="208" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
              50-bp sliding-window GC
            </text>
          </g>

          {/* Node: Auditable Payload */}
          <g
            tabIndex={0}
            role="button"
            aria-pressed={selectedId === "provenance"}
            onClick={() => setSelectedId("provenance")}
            onKeyDown={(e) => handleKeyDown(e, "provenance")}
            className={nodeClass("provenance", true)}
          >
            <rect
              x="724"
              y="272"
              width="178"
              height="92"
              rx="12"
              className={`fill-slate-900 stroke-[2] dark:fill-slate-900 ${
                selectedId === "provenance"
                  ? "stroke-teal-400"
                  : "stroke-slate-700"
              }`}
            />
            <text x="738" y="293" className="fill-teal-300 font-mono text-[10px] font-bold">
              OUTPUT PROVENANCE
            </text>
            <text x="738" y="313" className="fill-white text-[13px] font-extrabold">
              Auditable Payload
            </text>
            <text x="738" y="332" className="fill-slate-300 text-[10.5px]">
              generator · lane · SOP diff
            </text>
            <text x="738" y="348" className="fill-amber-300 text-[10px] font-semibold">
              Wet-lab validation separate
            </text>
          </g>
        </svg>
      </div>

      {/* Node Inspector */}
      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-md bg-teal-50 px-2 py-0.5 font-mono text-[11px] font-extrabold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
            {activeNode.badge}
          </span>
          <span className="text-sm font-extrabold text-slate-900 dark:text-white">
            {activeNode.label}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            — Click any component above to inspect its boundary
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {activeNode.role}
        </p>
        <p className="mt-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          Contract: {activeNode.contract}
        </p>
      </div>
    </figure>
  );
}
