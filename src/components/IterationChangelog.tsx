import { ArrowRight } from 'lucide-react';
import { ITERATION_PHASES } from '../data/comparisonData';

export function IterationChangelog() {
  return (
    <section id="changelog" className="py-8 sm:py-12 scroll-mt-16 border-t border-slate-200">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            04. Two-Phase Iteration Changelog
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">
            Clear separation between the initial UX/feature overhaul (Original → Enhanced V1) and
            the subsequent brand-restoration &amp; homepage decluttering pass (Enhanced V1 →
            Enhanced Ver2).
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {ITERATION_PHASES.map((phase) => (
            <div
              key={phase.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-slate-200">
                <div
                  className="text-xs font-semibold font-mono"
                  style={{ color: phase.accentHex }}
                >
                  {phase.phaseLabel}
                </div>
                <h3 className="mt-1.5 text-lg font-bold text-slate-950 leading-snug text-balance">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{phase.subtitle}</p>
              </div>

              <div className="divide-y divide-slate-200 flex-1">
                {phase.changes.map((change, index) => (
                  <div key={change.title} className="p-6">
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                      <span className="font-mono tabular-nums">0{index + 1}</span>
                      <span>{change.area}</span>
                    </div>
                    <h4 className="mt-1.5 text-sm font-bold text-slate-950 leading-snug">
                      {change.title}
                    </h4>

                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2.5 items-start text-xs">
                      <div>
                        <div className="font-semibold text-slate-500">Before</div>
                        <p className="mt-0.5 text-slate-600 leading-relaxed">{change.before}</p>
                      </div>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-slate-400 hidden sm:block mt-4 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="font-semibold text-slate-900">After</div>
                        <p className="mt-0.5 text-slate-800 leading-relaxed">{change.after}</p>
                      </div>
                    </div>

                    <p className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-800">Impact:</span> {change.impact}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
