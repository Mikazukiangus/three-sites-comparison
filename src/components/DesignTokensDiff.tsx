import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { COLOR_TOKENS, TERMINOLOGY_ROWS } from '../data/comparisonData';

export function DesignTokensDiff() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1400);
  };

  return (
    <section id="tokens" className="py-8 sm:py-10 scroll-mt-16 border-t border-slate-200">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            02. Design Tokens &amp; Brand Terminology Diff
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">
            Verified CSS color values and ecosystem naming extracted from each live build. Click
            any color token to copy its hex value.
          </p>
        </div>

        {/* Color Tokens Table */}
        <div className="mt-6 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
            <h3 className="text-sm font-semibold text-slate-950">Color System Evolution</h3>
            <span className="text-xs text-slate-500 font-mono">
              5 verified surface &amp; accent roles
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-5 w-[28%]">Token Role</th>
                  <th className="py-3 px-4 w-[24%] border-l border-slate-200">Original Site</th>
                  <th className="py-3 px-4 w-[24%] border-l border-slate-200">Enhanced (V1)</th>
                  <th className="py-3 px-4 w-[24%] border-l border-slate-200">Enhanced Ver2</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {COLOR_TOKENS.map((token) => (
                  <tr key={token.role} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-5 align-top">
                      <div className="font-semibold text-slate-900">{token.role}</div>
                      <div className="mt-0.5 text-slate-500">{token.note}</div>
                    </td>
                    {[token.original, token.enhancedV1, token.enhancedV2].map((swatch, idx) => {
                      const isCopied = copiedHex === swatch.hex;
                      return (
                        <td
                          key={`${token.role}-${idx}`}
                          className="py-3.5 px-4 border-l border-slate-100 align-middle"
                        >
                          <button
                            type="button"
                            onClick={() => handleCopy(swatch.hex)}
                            className="group w-full flex items-center justify-between gap-3 text-left rounded-md px-2 py-1.5 hover:bg-slate-100/80 transition-colors cursor-pointer"
                            title={`Copy ${swatch.hex}`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span
                                className="w-6 h-6 rounded-md border border-black/10 shrink-0"
                                style={{ backgroundColor: swatch.hex }}
                                aria-hidden="true"
                              />
                              <span className="min-w-0">
                                <span className="block font-mono font-semibold text-slate-900 tabular-nums">
                                  {swatch.hex}
                                </span>
                                <span className="block text-[11px] text-slate-500 truncate">
                                  {swatch.label}
                                </span>
                              </span>
                            </span>
                            <span className="text-slate-400 group-hover:text-slate-700 shrink-0">
                              {isCopied ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Terminology & Naming Alignment Table */}
        <div className="mt-6 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
            <h3 className="text-sm font-semibold text-slate-950">
              Brand &amp; Ecosystem Naming Alignment
            </h3>
            <span className="text-xs text-slate-500">
              V1 rebranded to Pantry Lane · Ver2 restored official FairPrice copy
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-5 w-[28%]">Ecosystem Concept</th>
                  <th className="py-3 px-4 w-[24%] border-l border-slate-200">Original Site</th>
                  <th className="py-3 px-4 w-[24%] border-l border-slate-200">Enhanced (V1)</th>
                  <th className="py-3 px-4 w-[24%] border-l border-slate-200">Enhanced Ver2</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {TERMINOLOGY_ROWS.map((row) => (
                  <tr key={row.concept} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-5 text-xs font-semibold text-slate-700">
                      {row.concept}
                    </td>
                    <td className="py-3 px-4 border-l border-slate-100 text-slate-700">
                      {row.original}
                    </td>
                    <td className="py-3 px-4 border-l border-slate-100 text-[#0F766E] font-medium">
                      {row.enhancedV1}
                    </td>
                    <td className="py-3 px-4 border-l border-slate-100 text-[#004B93] font-medium">
                      {row.enhancedV2}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
