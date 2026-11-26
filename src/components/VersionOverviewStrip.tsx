import { ExternalLink } from 'lucide-react';
import { SITES, type VersionKey } from '../data/comparisonData';

const VERSION_ORDER: VersionKey[] = ['original', 'enhancedV1', 'enhancedV2'];

export function VersionOverviewStrip() {
  return (
    <section id="top" className="pt-10 pb-8 sm:pt-12 sm:pb-10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-slate-500">
            Side-by-Side Product &amp; UX Comparison · 3 Live Builds Audited
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-[1.14] text-balance">
            Original FairPrice vs. Enhanced V1 vs. Enhanced Ver2
          </h1>
          <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed max-w-[68ch]">
            A verified breakdown of structural, visual, and functional changes across the production
            FairPrice storefront, the Pantry Lane meal-first redesign (V1), and the FairPrice
            brand-restored second iteration (Ver2).
          </p>
        </div>

        <div className="mt-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {VERSION_ORDER.map((key, index) => {
              const site = SITES[key];
              return (
                <div key={site.key} className="p-6 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-slate-500 font-mono tabular-nums">
                        0{index + 1}. {site.label}
                      </span>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#004B93] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span className="font-mono">{site.displayUrl}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    </div>

                    <h2 className="mt-2.5 text-lg font-bold text-slate-950 tracking-tight">
                      {site.brandName}
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      {site.framework} <span aria-hidden="true">·</span> {site.fontStack}
                    </p>

                    <p className="mt-3.5 text-sm text-slate-600 leading-relaxed">
                      {site.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-slate-500">Core Palette</span>
                      <div className="flex items-center gap-2 font-mono text-[11px] text-slate-600 tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="w-3 h-3 rounded-sm border border-black/10 shrink-0"
                            style={{ backgroundColor: site.primaryHex }}
                            aria-hidden="true"
                          />
                          {site.primaryHex}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          /
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="w-3 h-3 rounded-sm border border-black/10 shrink-0"
                            style={{ backgroundColor: site.accentHex }}
                            aria-hidden="true"
                          />
                          {site.accentHex}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                      {site.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                            style={{ backgroundColor: site.primaryHex }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
