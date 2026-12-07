"use client";

import { useState } from "react";

type ViewMode = "both" | "patching" | "navigator";

export default function ConstrainedDpNavigatorDiagram() {
  const [view, setView] = useState<ViewMode>("both");
  const [playing, setPlaying] = useState(true);

  const showLeft = view === "both" || view === "patching";
  const showRight = view === "both" || view === "navigator";

  return (
    <section
      aria-labelledby="dp-navigator-heading"
      className="border-b border-slate-200 bg-white px-6 py-16 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
              How It Works · Animated Flow
            </p>
            <h2
              id="dp-navigator-heading"
              className="mt-1.5 text-2xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white sm:text-3xl"
            >
              Sequential Patching vs. Constrained DP Navigator
            </h2>
            <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Conventional post-hoc patching fixes one sequence violation at a time, often re-introducing another.
              FactorForge prunes forbidden motifs from the state graph up front and solves the global synonymous route in one deterministic pass.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Diagram view mode"
              className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              {(
                [
                  ["both", "Compare"],
                  ["patching", "Patching"],
                  ["navigator", "DP Navigator"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setView(key)}
                  className={`rounded-lg px-2.5 py-1 transition-colors ${
                    view === key
                      ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-pressed={!playing}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {playing ? "Pause flow" : "Play flow"}
            </button>
          </div>
        </div>

        <figure className="mt-7 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/90 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950/70 sm:p-6">
          <style>{`
            @keyframes ffDashForward {
              from { stroke-dashoffset: 36; }
              to { stroke-dashoffset: 0; }
            }
            @keyframes ffDashLoop {
              from { stroke-dashoffset: 28; }
              to { stroke-dashoffset: 0; }
            }
            .ff-flow-dp {
              stroke-dasharray: 10 8;
              animation: ffDashForward 1.6s linear infinite;
            }
            .ff-flow-loop {
              stroke-dasharray: 8 6;
              animation: ffDashLoop 1.5s linear infinite;
            }
            .ff-paused .ff-flow-dp,
            .ff-paused .ff-flow-loop {
              animation-play-state: paused;
            }
            @media (prefers-reduced-motion: reduce) {
              .ff-flow-dp,
              .ff-flow-loop {
                animation: none !important;
              }
            }
          `}</style>

          <div
            className={`grid gap-5 ${
              view === "both" ? "lg:grid-cols-[0.88fr_1.12fr]" : "grid-cols-1"
            } ${playing ? "" : "ff-paused"}`}
          >
            {/* LEFT PANEL: Sequential Patching */}
            {showLeft && (
              <div className="flex flex-col rounded-2xl border border-rose-200/90 bg-gradient-to-b from-rose-50/80 to-white p-4 dark:border-rose-900/60 dark:from-rose-950/25 dark:to-slate-900/80">
                <div className="flex items-center justify-between gap-2 pb-2">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Conventional: Sequential Patching
                  </span>
                  <span className="rounded-full bg-rose-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                    Whack-a-mole loop
                  </span>
                </div>

                <svg
                  viewBox="0 0 420 300"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Conventional sequential patching creates a loop where fixing one constraint breaks another"
                >
                  <defs>
                    <marker
                      id="ff-arrow-amber"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
                    </marker>
                    <marker
                      id="ff-arrow-rose"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
                    </marker>
                  </defs>

                  {/* Cycle arcs */}
                  <path
                    d="M 278 58 Q 332 68 332 118"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                    markerEnd="url(#ff-arrow-amber)"
                    className="ff-flow-loop"
                  />
                  <path
                    d="M 332 178 Q 332 232 278 242"
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="3"
                    markerEnd="url(#ff-arrow-amber)"
                    className="ff-flow-loop"
                  />
                  <path
                    d="M 142 242 Q 88 232 88 178"
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth="3"
                    markerEnd="url(#ff-arrow-rose)"
                    className="ff-flow-loop"
                  />
                  <path
                    d="M 88 118 Q 88 68 142 58"
                    fill="none"
                    stroke="#e11d48"
                    strokeWidth="3.2"
                    markerEnd="url(#ff-arrow-rose)"
                    className="ff-flow-loop"
                  />

                  {/* Animated conflict dot traveling around the loop */}
                  {playing && (
                    <circle r="4.5" fill="#e11d48">
                      <animateMotion
                        dur="5.2s"
                        repeatCount="indefinite"
                        path="M 278 58 Q 332 68 332 118 L 332 178 Q 332 232 278 242 L 142 242 Q 88 232 88 178 L 88 118 Q 88 68 142 58 Z"
                      />
                    </circle>
                  )}

                  {/* 1 -> 2 Alert (Top-Right): text always 100% opaque, border highlights when dot passes (t ~ 0.06) */}
                  <g>
                    <rect
                      x="288"
                      y="24"
                      width="124"
                      height="36"
                      rx="8"
                      className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/90 dark:stroke-amber-500"
                      strokeWidth="1.2"
                    >
                      {playing && (
                        <animate
                          attributeName="stroke-width"
                          dur="5.2s"
                          repeatCount="indefinite"
                          keyTimes="0;0.06;0.18;0.94;1"
                          values="2;3;1.2;1.2;2"
                        />
                      )}
                    </rect>
                    <text
                      x="350"
                      y="39"
                      textAnchor="middle"
                      className="fill-amber-950 text-[9.5px] font-bold dark:fill-amber-100"
                    >
                      Motif / splice
                    </text>
                    <text
                      x="350"
                      y="52"
                      textAnchor="middle"
                      className="fill-amber-900 text-[9.5px] font-bold dark:fill-amber-200"
                    >
                      violation!
                    </text>
                  </g>

                  {/* 2 -> 3 Alert (Bottom-Right): text always 100% opaque, border highlights when dot passes (t ~ 0.25) */}
                  <g>
                    <rect
                      x="294"
                      y="232"
                      width="118"
                      height="36"
                      rx="8"
                      className="fill-orange-100 stroke-orange-500 dark:fill-orange-950/90 dark:stroke-orange-500"
                      strokeWidth="1.2"
                    >
                      {playing && (
                        <animate
                          attributeName="stroke-width"
                          dur="5.2s"
                          repeatCount="indefinite"
                          keyTimes="0;0.16;0.25;0.38;1"
                          values="1.2;1.2;3;1.2;1.2"
                        />
                      )}
                    </rect>
                    <text
                      x="353"
                      y="247"
                      textAnchor="middle"
                      className="fill-orange-950 text-[9.5px] font-bold dark:fill-orange-100"
                    >
                      Local GC / 5&prime;
                    </text>
                    <text
                      x="353"
                      y="260"
                      textAnchor="middle"
                      className="fill-orange-900 text-[9.5px] font-bold dark:fill-orange-200"
                    >
                      MFE breaks!
                    </text>
                  </g>

                  {/* 3 -> 4 Alert (Bottom-Left): text always 100% opaque, border highlights when dot passes (t ~ 0.53) */}
                  <g>
                    <rect
                      x="8"
                      y="232"
                      width="118"
                      height="36"
                      rx="8"
                      className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/90 dark:stroke-rose-500"
                      strokeWidth="1.2"
                    >
                      {playing && (
                        <animate
                          attributeName="stroke-width"
                          dur="5.2s"
                          repeatCount="indefinite"
                          keyTimes="0;0.43;0.53;0.66;1"
                          values="1.2;1.2;3;1.2;1.2"
                        />
                      )}
                    </rect>
                    <text
                      x="67"
                      y="247"
                      textAnchor="middle"
                      className="fill-rose-950 text-[9.5px] font-bold dark:fill-rose-100"
                    >
                      CAI / repeat
                    </text>
                    <text
                      x="67"
                      y="260"
                      textAnchor="middle"
                      className="fill-rose-900 text-[9.5px] font-bold dark:fill-rose-200"
                    >
                      regression!
                    </text>
                  </g>

                  {/* 4 -> 1 Alert (Top-Left): text always 100% opaque, border highlights when dot passes (t ~ 0.72) */}
                  <g>
                    <rect
                      x="8"
                      y="24"
                      width="124"
                      height="36"
                      rx="8"
                      className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/90 dark:stroke-rose-500"
                      strokeWidth="1.2"
                    >
                      {playing && (
                        <animate
                          attributeName="stroke-width"
                          dur="5.2s"
                          repeatCount="indefinite"
                          keyTimes="0;0.62;0.72;0.86;1"
                          values="1.2;1.2;3;1.2;1.2"
                        />
                      )}
                    </rect>
                    <text
                      x="70"
                      y="39"
                      textAnchor="middle"
                      className="fill-rose-950 text-[9.5px] font-bold dark:fill-rose-100"
                    >
                      Forbidden motif
                    </text>
                    <text
                      x="70"
                      y="52"
                      textAnchor="middle"
                      className="fill-rose-900 text-[9.5px] font-bold dark:fill-rose-200"
                    >
                      reappears!
                    </text>
                  </g>

                  {/* Step 1 */}
                  <g>
                    <rect
                      x="144"
                      y="26"
                      width="132"
                      height="56"
                      rx="12"
                      className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
                      strokeWidth="1.4"
                    />
                    <text
                      x="210"
                      y="49"
                      textAnchor="middle"
                      className="fill-slate-900 text-[12px] font-bold dark:fill-white"
                    >
                      1. Greedy Max-CAI
                    </text>
                    <text
                      x="210"
                      y="67"
                      textAnchor="middle"
                      className="fill-slate-500 text-[10px] dark:fill-slate-400"
                    >
                      Pick top codon per AA
                    </text>
                  </g>

                  {/* Step 2 */}
                  <g>
                    <rect
                      x="252"
                      y="120"
                      width="156"
                      height="56"
                      rx="12"
                      className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
                      strokeWidth="1.4"
                    />
                    <text
                      x="330"
                      y="143"
                      textAnchor="middle"
                      className="fill-slate-900 text-[12px] font-bold dark:fill-white"
                    >
                      2. Patch Motif / Splice
                    </text>
                    <text
                      x="330"
                      y="161"
                      textAnchor="middle"
                      className="fill-slate-500 text-[10px] dark:fill-slate-400"
                    >
                      Local codon swap
                    </text>
                  </g>

                  {/* Step 3 */}
                  <g>
                    <rect
                      x="138"
                      y="216"
                      width="144"
                      height="56"
                      rx="12"
                      className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
                      strokeWidth="1.4"
                    />
                    <text
                      x="210"
                      y="239"
                      textAnchor="middle"
                      className="fill-slate-900 text-[12px] font-bold dark:fill-white"
                    >
                      3. GC Spike / 5&prime; Hairpin
                    </text>
                    <text
                      x="210"
                      y="257"
                      textAnchor="middle"
                      className="fill-slate-500 text-[10px] dark:fill-slate-400"
                    >
                      Side-effect emerges
                    </text>
                  </g>

                  {/* Step 4 */}
                  <g>
                    <rect
                      x="12"
                      y="120"
                      width="152"
                      height="56"
                      rx="12"
                      className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
                      strokeWidth="1.4"
                    />
                    <text
                      x="88"
                      y="143"
                      textAnchor="middle"
                      className="fill-slate-900 text-[12px] font-bold dark:fill-white"
                    >
                      4. Patch GC / Local Fix
                    </text>
                    <text
                      x="88"
                      y="161"
                      textAnchor="middle"
                      className="fill-slate-500 text-[10px] dark:fill-slate-400"
                    >
                      Edit neighbors again
                    </text>
                  </g>
                </svg>

                <p className="mt-auto pt-2 text-center text-xs font-semibold text-rose-800 dark:text-rose-300">
                  Fixing one constraint locally can re-break another.
                </p>
              </div>
            )}

            {/* RIGHT PANEL: FactorForge Constrained DP Navigator */}
            {showRight && (
              <div className="flex flex-col rounded-2xl border border-teal-200/90 bg-gradient-to-b from-teal-50/75 to-white p-4 dark:border-teal-900/60 dark:from-teal-950/25 dark:to-slate-900/80">
                <div className="flex items-center justify-between gap-2 pb-2">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                    FactorForge: Constrained DP Navigator
                  </span>
                  <span className="rounded-full bg-teal-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                    One deterministic pass
                  </span>
                </div>

                <svg
                  viewBox="0 0 540 300"
                  className="h-auto w-full"
                  role="img"
                  aria-label="FactorForge constrained dynamic programming prunes forbidden motifs up front and finds the global optimal synonymous route in one pass"
                >
                  <defs>
                    <marker
                      id="ff-arrow-teal"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                    </marker>
                    <marker
                      id="ff-arrow-slate"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="5"
                      markerHeight="5"
                      orient="auto"
                    >
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
                    </marker>
                  </defs>

                  {/* Shaded In-DP GC corridor */}
                  <polygon
                    points="58,150 130,66 360,66 432,150 360,234 130,234"
                    className="fill-teal-100/55 stroke-teal-300/70 dark:fill-teal-950/45 dark:stroke-teal-800/70"
                    strokeWidth="1.2"
                  />

                  {/* Top corridor label: always 100% opaque, pointer line highlights as dot passes (t ~ 0.34) */}
                  <g>
                    <text
                      x="245"
                      y="30"
                      textAnchor="middle"
                      className="fill-slate-900 text-[10.5px] font-bold dark:fill-slate-100"
                    >
                      Global GC% &amp; 45-nt Initiation GC Band (In-DP Hard)
                    </text>
                    <path
                      d="M 195 36 Q 175 48 165 65"
                      fill="none"
                      stroke="#0f766e"
                      strokeWidth="1.2"
                    >
                      {playing && (
                        <animate
                          attributeName="stroke-width"
                          dur="3.4s"
                          repeatCount="indefinite"
                          keyTimes="0;0.18;0.34;0.54;1"
                          values="1.2;1.2;2.8;1.2;1.2"
                        />
                      )}
                    </path>
                  </g>

                  {/* Background synonymous DAG edges */}
                  <g stroke="#94a3b8" strokeWidth="1.2" strokeOpacity="0.55" fill="none">
                    {/* Start -> Col 1 */}
                    <line x1="58" y1="150" x2="132" y2="86" />
                    <line x1="58" y1="150" x2="132" y2="128" />
                    <line x1="58" y1="150" x2="132" y2="180" />
                    <line x1="58" y1="150" x2="132" y2="218" />

                    {/* Col 1 -> Col 2 */}
                    <line x1="132" y1="86" x2="208" y2="86" />
                    <line x1="132" y1="86" x2="208" y2="128" />
                    <line x1="132" y1="128" x2="208" y2="86" />
                    <line x1="132" y1="128" x2="208" y2="180" />
                    <line x1="132" y1="180" x2="208" y2="180" />
                    <line x1="132" y1="180" x2="208" y2="218" />
                    <line x1="132" y1="218" x2="208" y2="180" />
                    <line x1="132" y1="218" x2="208" y2="218" />

                    {/* Col 2 -> Col 3 */}
                    <line x1="208" y1="86" x2="284" y2="86" />
                    <line x1="208" y1="86" x2="284" y2="128" />
                    <line x1="208" y1="128" x2="284" y2="86" />
                    <line x1="208" y1="128" x2="284" y2="128" />
                    <line x1="208" y1="180" x2="284" y2="180" />
                    <line x1="208" y1="218" x2="284" y2="180" />
                    <line x1="208" y1="218" x2="284" y2="218" />

                    {/* Col 3 -> Col 4 */}
                    <line x1="284" y1="86" x2="360" y2="86" />
                    <line x1="284" y1="86" x2="360" y2="128" />
                    <line x1="284" y1="128" x2="360" y2="86" />
                    <line x1="284" y1="180" x2="360" y2="180" />
                    <line x1="284" y1="180" x2="360" y2="218" />
                    <line x1="284" y1="218" x2="360" y2="218" />

                    {/* Col 4 -> End */}
                    <line x1="360" y1="86" x2="432" y2="150" />
                    <line x1="360" y1="180" x2="432" y2="150" />
                    <line x1="360" y1="218" x2="432" y2="150" />
                  </g>

                  {/* Pruned automaton edges (Red X markers) */}
                  {[
                    [170, 107],
                    [170, 199],
                    [246, 199],
                    [322, 107],
                    [322, 199],
                  ].map(([cx, cy], idx) => (
                    <g key={idx}>
                      <circle cx={cx} cy={cy} r="7.5" className="fill-rose-50 dark:fill-rose-950" />
                      <line x1={cx - 4.5} y1={cy - 4.5} x2={cx + 4.5} y2={cy + 4.5} stroke="#e11d48" strokeWidth="2.2" strokeLinecap="round" />
                      <line x1={cx + 4.5} y1={cy - 4.5} x2={cx - 4.5} y2={cy + 4.5} stroke="#e11d48" strokeWidth="2.2" strokeLinecap="round" />
                    </g>
                  ))}

                  {/* Optimal DP Route (solid glow + animated flow overlay) */}
                  <path
                    d="M 58 150 L 132 180 L 208 128 L 284 180 L 360 128 L 432 150"
                    fill="none"
                    stroke="#14b8a6"
                    strokeWidth="6"
                    strokeOpacity="0.22"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    id="ff-dp-optimal-path"
                    d="M 58 150 L 132 180 L 208 128 L 284 180 L 360 128 L 432 150"
                    fill="none"
                    stroke="#0d9488"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    markerEnd="url(#ff-arrow-teal)"
                  />
                  <path
                    d="M 58 150 L 132 180 L 208 128 L 284 180 L 360 128 L 432 150"
                    fill="none"
                    stroke="#5eead4"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ff-flow-dp"
                  />

                  {/* Moving glowing packet along the optimal DP path */}
                  {playing && (
                    <circle r="5" fill="#14b8a6" stroke="#ffffff" strokeWidth="1.5">
                      <animateMotion
                        dur="3.4s"
                        repeatCount="indefinite"
                        path="M 58 150 L 132 180 L 208 128 L 284 180 L 360 128 L 432 150"
                      />
                    </circle>
                  )}

                  {/* DAG nodes */}
                  {[132, 208, 284, 360].map((x, colIdx) =>
                    [86, 128, 180, 218].map((y, rowIdx) => {
                      const isOptimal =
                        (colIdx === 0 && rowIdx === 2) ||
                        (colIdx === 1 && rowIdx === 1) ||
                        (colIdx === 2 && rowIdx === 2) ||
                        (colIdx === 3 && rowIdx === 1);
                      return (
                        <circle
                          key={`${colIdx}-${rowIdx}`}
                          cx={x}
                          cy={y}
                          r={isOptimal ? 6.5 : 5}
                          className={
                            isOptimal
                              ? "fill-teal-500 stroke-teal-900 dark:stroke-teal-100"
                              : "fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600"
                          }
                          strokeWidth={isOptimal ? "2" : "1.4"}
                        />
                      );
                    })
                  )}

                  {/* Start & End nodes */}
                  <circle cx="58" cy="150" r="7" className="fill-white stroke-teal-700 dark:fill-slate-900 dark:stroke-teal-400" strokeWidth="2.2" />
                  <text x="30" y="146" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
                    AA 1
                  </text>
                  <text x="30" y="160" textAnchor="middle" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
                    (Start)
                  </text>

                  <circle cx="432" cy="150" r="7" className="fill-teal-600 stroke-white dark:stroke-slate-900" strokeWidth="2" />
                  <text x="432" y="131" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold dark:fill-white">
                    AA N
                  </text>

                  {/* Arrow to Post-DP QC pill: text always 100% opaque, border highlights when dot arrives (t ~ 0.90) */}
                  <g>
                    <line
                      x1="440"
                      y1="150"
                      x2="458"
                      y2="150"
                      stroke="#0d9488"
                      strokeWidth="2"
                      markerEnd="url(#ff-arrow-teal)"
                    />
                    <rect
                      x="460"
                      y="120"
                      width="74"
                      height="60"
                      rx="10"
                      className="fill-white stroke-teal-700 dark:fill-slate-900 dark:stroke-teal-400"
                      strokeWidth="1.5"
                    >
                      {playing && (
                        <animate
                          attributeName="stroke-width"
                          dur="3.4s"
                          repeatCount="indefinite"
                          keyTimes="0;0.78;0.90;0.99;1"
                          values="1.5;1.5;3.2;2.2;1.5"
                        />
                      )}
                    </rect>
                    <text x="497" y="138" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-extrabold dark:fill-teal-200">
                      Post-DP QC
                    </text>
                    <text x="497" y="152" textAnchor="middle" className="fill-slate-800 text-[8.5px] font-medium dark:fill-slate-200">
                      60-nt 5&prime; MFE
                    </text>
                    <text x="497" y="165" textAnchor="middle" className="fill-slate-800 text-[8.5px] font-medium dark:fill-slate-200">
                      50-bp GC
                    </text>
                  </g>

                  {/* Global Optimal Path callout: text always 100% opaque, pointer highlights when dot passes (t ~ 0.74) */}
                  <g>
                    <text x="436" y="48" textAnchor="middle" className="fill-teal-900 text-[10.5px] font-bold dark:fill-teal-200">
                      Global Optimal Path (DP)
                    </text>
                    <path d="M 412 54 L 386 130" fill="none" stroke="#0f766e" strokeWidth="1.3">
                      {playing && (
                        <animate
                          attributeName="stroke-width"
                          dur="3.4s"
                          repeatCount="indefinite"
                          keyTimes="0;0.60;0.74;0.90;1"
                          values="1.3;1.3;2.8;1.3;1.3"
                        />
                      )}
                    </path>
                  </g>

                  {/* Bottom-left Pruned callout: text always 100% opaque, pointer highlights when dot passes (t ~ 0.14) */}
                  <g>
                    <text x="115" y="268" textAnchor="middle" className="fill-rose-900 text-[10px] font-bold dark:fill-rose-200">
                      Type IIS &amp; &ge;6-nt Homopolymers
                    </text>
                    <text x="115" y="282" textAnchor="middle" className="fill-slate-800 text-[9.5px] font-medium dark:fill-slate-300">
                      (Automaton-pruned before search)
                    </text>
                    <path d="M 145 256 Q 162 232 168 209" fill="none" stroke="#e11d48" strokeWidth="1.3">
                      {playing && (
                        <animate
                          attributeName="stroke-width"
                          dur="3.4s"
                          repeatCount="indefinite"
                          keyTimes="0;0.14;0.32;0.94;1"
                          values="2;2.8;1.3;1.3;2"
                        />
                      )}
                    </path>
                  </g>

                  {/* Bottom-right Experimental 3DP callout: text always 100% opaque, border highlights when dot hits node (284, 180) (t ~ 0.58) */}
                  <g>
                    <path
                      d="M 332 266 Q 294 252 286 190"
                      fill="none"
                      stroke="#7c3aed"
                      strokeWidth="1.6"
                      strokeDasharray="3 3"
                      markerEnd="url(#ff-arrow-slate)"
                    />
                    <rect
                      x="334"
                      y="246"
                      width="196"
                      height="42"
                      rx="10"
                      className="fill-purple-100/90 stroke-purple-500 dark:fill-purple-950/60 dark:stroke-purple-500"
                      strokeWidth="1.3"
                    >
                      {playing && (
                        <animate
                          attributeName="stroke-width"
                          dur="3.4s"
                          repeatCount="indefinite"
                          keyTimes="0;0.44;0.58;0.74;1"
                          values="1.3;1.3;3;1.3;1.3"
                        />
                      )}
                    </rect>
                    <text x="432" y="263" textAnchor="middle" className="fill-purple-950 text-[10px] font-bold dark:fill-purple-100">
                      Optional Experimental 3DP
                    </text>
                    <text x="432" y="278" textAnchor="middle" className="fill-slate-800 text-[9px] font-medium dark:fill-slate-200">
                      PDB/mmCIF reviewed position pacing
                    </text>
                  </g>
                </svg>

                <p className="mt-auto pt-2 text-center text-xs font-semibold text-teal-800 dark:text-teal-300">
                  Hard motifs &amp; GC bands enforced jointly in one deterministic pass.
                </p>
              </div>
            )}
          </div>

          <figcaption className="mt-5 grid gap-3 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300 sm:grid-cols-3">
            <div>
              <span className="font-mono font-bold text-rose-700 dark:text-rose-300">1. In-DP Hard Pruning</span>
              <p className="mt-1">
                Aho-Corasick automaton eliminates configured Type IIS motifs, &ge;6-nt homopolymers, and custom forbidden patterns across codon junctions and flanks.
              </p>
            </div>
            <div>
              <span className="font-mono font-bold text-teal-700 dark:text-teal-300">2. In-DP Global Route</span>
              <p className="mt-1">
                Maximizes host-relative codon adaptation and 5&prime; proxy terms inside exact global GC% bounds and the 45-nt initiation GC band (DP v2.1.1).
              </p>
            </div>
            <div>
              <span className="font-mono font-bold text-purple-700 dark:text-purple-300">3. Post-DP QC &amp; 3DP</span>
              <p className="mt-1">
                Independently computes 60-nt 5&prime; MFE and 50-bp GC windows after generation; experimental 3DP compares structure-conditioned choices side-by-side.
              </p>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
