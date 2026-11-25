import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import { AlertTriangle, CheckCircle2, Expand, FlaskConical } from 'lucide-react';
import {
  BRIDGE7_CHART_DATA,
  CUDA_KERNEL_BENCHMARKS,
  PHASE10_ISOLATION_DATA,
  RESEARCH_TRACKS,
} from '../data/portfolioData';

function ResearchVisualization({ track }) {
  if (track.chartType === 'isolation') {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070B12]/90 p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-white">
              Phase 10 2×2 Isolation Matrix (120.0M FineWeb-Edu Tokens)
            </h4>
            <p className="text-xs text-slate-400">
              Causal FWE Validation CE (lower is better) vs. 2,048-Probe Associative KV Recall (%)
            </p>
          </div>
          <span className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-cyan-300">
            wraparound = 0.0M
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 12, right: 18, bottom: 18, left: 0 }}>
              <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="fweCe"
                name="FWE Val CE"
                domain={[3.68, 3.85]}
                reversed
                tick={{ fill: '#94A3B8', fontSize: 11 }}
                label={{
                  value: 'Causal FWE Val CE (better →)',
                  position: 'bottom',
                  offset: 0,
                  fill: '#94A3B8',
                  fontSize: 11,
                }}
              />
              <YAxis
                type="number"
                dataKey="kvRecall"
                name="KV Recall %"
                domain={[0, 48]}
                tick={{ fill: '#94A3B8', fontSize: 11 }}
                label={{
                  value: 'KV_2048 (%)',
                  angle: -90,
                  position: 'insideLeft',
                  fill: '#94A3B8',
                  fontSize: 11,
                }}
              />
              <ZAxis type="number" dataKey="tokPerSec" range={[90, 260]} />
              <Tooltip
                cursor={{ strokeDasharray: '3 3', stroke: '#475569' }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const d = payload[0].payload;
                  return (
                    <div className="rounded-lg border border-slate-700 bg-slate-950/95 p-2.5 text-xs shadow-xl">
                      <div className="font-semibold text-white">{d.arm}</div>
                      <div className="mt-1 font-mono text-cyan-300">FWE CE: {d.fweCe.toFixed(3)}</div>
                      <div className="font-mono text-emerald-300">KV_2048: {d.kvRecall}%</div>
                      <div className="font-mono text-slate-300">
                        Speed: {d.tokPerSec}k tok/s · VRAM: {d.vramGiB} GiB
                      </div>
                    </div>
                  );
                }}
              />
              <Scatter data={PHASE10_ISOLATION_DATA}>
                {PHASE10_ISOLATION_DATA.map((entry) => {
                  const color =
                    entry.family === 'Child-Attn'
                      ? '#22D3EE'
                      : entry.family === 'Looped'
                        ? '#F59E0B'
                        : entry.family === 'Dense Muon'
                          ? '#34D399'
                          : '#94A3B8';
                  return <Cell key={entry.arm} fill={color} />;
                })}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Plain Dense Muon (Best CE: 3.703)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" /> Unlooped + Child-Attn (3.90×–4.77× KV)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Looped 12×2 (40.2% KV; rejected at 60M)
          </span>
        </div>
      </div>
    );
  }

  if (track.chartType === 'cuda') {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070B12]/90 p-4">
        <h4 className="text-sm font-semibold text-white">
          Verified Native CUDA C++ Microkernels (RTX 5060 Ti `sm_120`)
        </h4>
        <p className="mt-0.5 text-xs text-slate-400">
          Compiled via nvcc with ctypes data_ptr() dispatch — sub-millisecond latency and cosine parity ≥ 0.99999994.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2 pr-3 font-medium">Kernel</th>
                <th className="py-2 pr-3 font-medium">Target</th>
                <th className="py-2 pr-3 font-medium text-right">PyTorch (ms)</th>
                <th className="py-2 pr-3 font-medium text-right">CUDA (ms)</th>
                <th className="py-2 pr-3 font-medium text-right">Speedup</th>
                <th className="py-2 font-medium text-right">Cosine</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 font-mono">
              {CUDA_KERNEL_BENCHMARKS.map((row) => (
                <tr key={row.kernel} className="text-slate-200">
                  <td className="py-2.5 pr-3 text-cyan-300">{row.kernel}</td>
                  <td className="py-2.5 pr-3 font-sans text-slate-300">{row.target}</td>
                  <td className="py-2.5 pr-3 text-right text-slate-400">{row.baselineMs.toFixed(4)}</td>
                  <td className="py-2.5 pr-3 text-right text-white">{row.kernelMs.toFixed(4)}</td>
                  <td className="py-2.5 pr-3 text-right font-semibold text-emerald-300">{row.speedup}</td>
                  <td className="py-2.5 text-right text-slate-300">{row.cosine}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (track.chartType === 'continual') {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#070B12]/90 p-4">
        <div className="mb-3">
          <h4 className="text-sm font-semibold text-white">
            Bridge 7: Closed-Book Natural Questions Extraction (Qwen2.5-1.5B, 3 Seeds)
          </h4>
          <p className="text-xs text-slate-400">
            Zero Q/A templates — bidirectional declarative pretraining in WikiText-2 and 50/50 FineWeb-Edu mixes.
          </p>
        </div>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={BRIDGE7_CHART_DATA} margin={{ top: 8, right: 12, bottom: 8, left: 0 }}>
              <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 10.5 }} />
              <YAxis unit="%" tick={{ fill: '#94A3B8', fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#020617',
                  borderColor: '#334155',
                  borderRadius: '0.5rem',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="acc" name="Containment Acc (%)" fill="#22D3EE" radius={[4, 4, 0, 0]} />
              <Bar dataKey="f1" name="Token F1 (%)" fill="#34D399" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-[#070B12]/90 p-4">
      <h4 className="text-sm font-semibold text-white">
        Typst Multimodal Pipeline Architecture (Image → Compilable `.typ` Source)
      </h4>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-3 text-xs">
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
          <div className="font-mono text-[11px] text-cyan-300">01 · Dataset &amp; Mix</div>
          <div className="mt-1 font-medium text-white">1,000+ Typst / PDF / Image Pairs</div>
          <p className="mt-1 text-slate-400">
            Verified 799 templates with zero compile failures plus Phase A→B text syntax mixing.
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
          <div className="font-mono text-[11px] text-emerald-300">02 · QLoRA Training</div>
          <div className="mt-1 font-medium text-white">Qwen3-VL (4B / 8B) + Unsloth</div>
          <p className="mt-1 text-slate-400">
            4-bit QLoRA vision-language fine-tuning tuned for structured markup synthesis.
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
          <div className="font-mono text-[11px] text-amber-300">03 · Compiler Eval</div>
          <div className="mt-1 font-medium text-white">200-File Held-Out Comparison</div>
          <p className="mt-1 text-slate-400">
            Compiles predicted `.typ` via Typst CLI v0.14.2 and diffs rendered pages against ground truth.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ResearchSection({ activeTrackId, onSelectTrack, onOpenFigure }) {
  const [showFalsifications, setShowFalsifications] = useState(true);
  const track = RESEARCH_TRACKS.find((t) => t.id === activeTrackId) || RESEARCH_TRACKS[0];

  return (
    <section id="research" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <FlaskConical className="h-3.5 w-3.5" />
              Flagship Research &amp; ML Systems
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Verified Case Studies &amp; Empirical Audits
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Select a research track below to inspect benchmark metrics, architecture isolation results, and explicit negative findings.
          </p>
        </div>

        <div className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {RESEARCH_TRACKS.map((item) => {
            const active = item.id === track.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTrack(item.id)}
                className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-cyan-400/60 bg-cyan-500/10 shadow-lg shadow-cyan-950/30'
                    : 'border-slate-800 bg-[#0B111C]/70 hover:border-slate-700 hover:bg-[#0D1524]'
                }`}
              >
                <div className="font-mono text-[11px] text-cyan-300">{item.badge}</div>
                <div className="mt-1.5 text-sm font-semibold text-white line-clamp-2">{item.title}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-800 bg-[#0B111C]/90 p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-block rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-xs text-cyan-200">
                {track.badge}
              </span>
              <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">{track.title}</h3>
              <p className="mt-1.5 max-w-3xl text-sm text-slate-300">{track.subtitle}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {track.summaryMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-slate-800 bg-[#070B12]/90 px-3.5 py-3"
              >
                <div className="text-[11px] font-medium text-slate-400">{m.label}</div>
                <div className="mt-1 font-mono text-sm font-semibold text-white">{m.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Key Implementations &amp; Verified Outcomes
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {track.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {track.falsifications.length > 0 && (
                <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4">
                  <button
                    type="button"
                    onClick={() => setShowFalsifications((prev) => !prev)}
                    className="flex w-full items-center justify-between text-left cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Falsifications &amp; Audit Corrections ({track.falsifications.length})
                    </span>
                    <span className="font-mono text-xs text-amber-200">
                      {showFalsifications ? 'Hide' : 'Show'}
                    </span>
                  </button>

                  {showFalsifications && (
                    <div className="mt-3 space-y-3">
                      {track.falsifications.map((f) => (
                        <div key={f.title} className="border-t border-amber-500/15 pt-2.5 text-xs">
                          <div className="font-semibold text-amber-100">{f.title}</div>
                          <p className="mt-1 leading-relaxed text-slate-300">{f.detail}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-6 space-y-4">
              <ResearchVisualization track={track} />

              {track.figures.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Lab Publication Figures (Click to Inspect)
                    </span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {track.figures.map((fig) => (
                      <button
                        key={fig.caption}
                        type="button"
                        onClick={() => onOpenFigure(fig)}
                        className="group overflow-hidden rounded-xl border border-slate-800 bg-[#070B12] text-left hover:border-cyan-500/50 transition-colors cursor-pointer"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-white">
                          <img
                            src={fig.src}
                            alt={fig.caption}
                            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
                            <Expand className="h-3 w-3" />
                            Zoom
                          </span>
                        </div>
                        <div className="p-2.5 text-[11px] leading-snug text-slate-300">
                          {fig.caption}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
