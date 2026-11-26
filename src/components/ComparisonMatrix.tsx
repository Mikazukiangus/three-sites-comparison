import { Fragment, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import {
  COMPARISON_CATEGORIES,
  COMPARISON_ROWS,
  type ChangeStatus,
  type ComparisonCategory,
} from '../data/comparisonData';

type DiffFocus = 'all' | 'v1' | 'v2';

function statusTextClass(status: ChangeStatus): string {
  switch (status) {
    case 'Added':
      return 'text-emerald-700';
    case 'Redesigned':
      return 'text-teal-700';
    case 'Restored':
      return 'text-[#004B93]';
    case 'Streamlined':
      return 'text-amber-700';
    case 'Retained':
      return 'text-slate-500';
    case 'Baseline':
    default:
      return 'text-slate-500';
  }
}

export function ComparisonMatrix() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ComparisonCategory>('All');
  const [diffFocus, setDiffFocus] = useState<DiffFocus>('all');
  const [query, setQuery] = useState('');
  const [expandedRowIds, setExpandedRowIds] = useState<string[]>([
    'brand-logo',
    'homepage-below-fold',
  ]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPARISON_ROWS.filter((row) => {
      if (selectedCategory !== 'All' && row.category !== selectedCategory) return false;
      if (diffFocus === 'v1' && !row.changedInV1) return false;
      if (diffFocus === 'v2' && !row.changedInV2) return false;
      if (!q) return true;
      const searchable = [
        row.category,
        row.dimension,
        row.original.summary,
        row.original.detail,
        row.enhancedV1.summary,
        row.enhancedV1.detail,
        row.enhancedV2.summary,
        row.enhancedV2.detail,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [selectedCategory, diffFocus, query]);

  const v2DeltaCount = useMemo(
    () => COMPARISON_ROWS.filter((r) => r.changedInV2).length,
    []
  );

  const toggleRow = (id: string) => {
    setExpandedRowIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setDiffFocus('all');
    setQuery('');
  };

  return (
    <section id="matrix" className="py-8 sm:py-10 scroll-mt-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              01. Side-by-Side Change Matrix
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Compare every functional, structural, and visual change across all three versions.
              Select any row to inspect the user goal and interface delta.
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap">
            Showing {filteredRows.length} of {COMPARISON_ROWS.length} dimensions · {v2DeltaCount}{' '}
            modified in Ver2
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-6 flex flex-col gap-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Diff Focus Segmented Control */}
            <div
              role="group"
              aria-label="Filter by iteration changes"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
            >
              {[
                { id: 'all' as DiffFocus, label: `All Dimensions (${COMPARISON_ROWS.length})` },
                { id: 'v1' as DiffFocus, label: `Changed in V1 (${COMPARISON_ROWS.length})` },
                { id: 'v2' as DiffFocus, label: `Changed in Ver2 (${v2DeltaCount})` },
              ].map((tab) => {
                const active = diffFocus === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDiffFocus(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter features, colors, labels..."
                aria-label="Search comparison matrix"
                className="w-full h-9 pl-9 pr-8 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#004B93] focus:ring-2 focus:ring-[#004B93]/15 transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear filter search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(['All', ...COMPARISON_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-white border-slate-200 text-slate-600 hover:text-slate-950 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-4 bg-white border border-slate-200 rounded-xl overflow-hidden">
          {filteredRows.length === 0 ? (
            <div className="py-14 px-6 text-center">
              <p className="text-sm font-semibold text-slate-900">
                No comparison rows match the current filter.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try clearing your search keyword or switching back to all dimensions.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-4 w-[22%]">Dimension</th>
                    <th className="py-3.5 px-4 w-[26%] border-l border-slate-200">
                      <span className="text-slate-900">Original Site</span>
                      <span className="block text-[11px] font-normal font-mono text-slate-500 mt-0.5">
                        fairprice.com.sg
                      </span>
                    </th>
                    <th className="py-3.5 px-4 w-[26%] border-l border-slate-200">
                      <span className="text-[#0F766E]">Enhanced Site (V1)</span>
                      <span className="block text-[11px] font-normal font-mono text-slate-500 mt-0.5">
                        fp2-enhanced.vercel.app
                      </span>
                    </th>
                    <th className="py-3.5 px-4 w-[26%] border-l border-slate-200">
                      <span className="text-[#004B93]">Enhanced Ver2</span>
                      <span className="block text-[11px] font-normal font-mono text-slate-500 mt-0.5">
                        fp-enhanced-ver2.vercel.app
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredRows.map((row) => {
                    const isExpanded = expandedRowIds.includes(row.id);
                    return (
                      <Fragment key={row.id}>
                        <tr
                          onClick={() => toggleRow(row.id)}
                          className="group hover:bg-slate-50/75 transition-colors cursor-pointer align-top"
                        >
                          <td className="py-4 px-4">
                            <div className="flex items-start gap-2">
                              <span className="mt-0.5 text-slate-400 group-hover:text-slate-700 shrink-0">
                                {isExpanded ? (
                                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                                ) : (
                                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                                )}
                              </span>
                              <div>
                                <div className="text-[11px] text-slate-500">{row.category}</div>
                                <div className="mt-0.5 font-semibold text-slate-950 leading-snug">
                                  {row.dimension}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="py-4 px-4 border-l border-slate-100">
                            <div
                              className={`text-[11px] font-semibold ${statusTextClass(
                                row.original.status
                              )}`}
                            >
                              {row.original.status}
                            </div>
                            <div className="mt-1 font-medium text-slate-900 leading-snug">
                              {row.original.summary}
                            </div>
                            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                              {row.original.detail}
                            </p>
                          </td>

                          <td className="py-4 px-4 border-l border-slate-100 bg-[#F0FDFA]/30">
                            <div
                              className={`text-[11px] font-semibold ${statusTextClass(
                                row.enhancedV1.status
                              )}`}
                            >
                              {row.enhancedV1.status}
                            </div>
                            <div className="mt-1 font-medium text-slate-900 leading-snug">
                              {row.enhancedV1.summary}
                            </div>
                            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                              {row.enhancedV1.detail}
                            </p>
                          </td>

                          <td
                            className={`py-4 px-4 border-l border-slate-100 ${
                              row.changedInV2 ? 'bg-[#EFF5FC]/55' : 'bg-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-[11px] font-semibold ${statusTextClass(
                                  row.enhancedV2.status
                                )}`}
                              >
                                {row.enhancedV2.status}
                              </span>
                              {row.changedInV2 && (
                                <span className="text-[11px] font-mono text-[#004B93]">
                                  V1 → Ver2 delta
                                </span>
                              )}
                            </div>
                            <div className="mt-1 font-medium text-slate-900 leading-snug">
                              {row.enhancedV2.summary}
                            </div>
                            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                              {row.enhancedV2.detail}
                            </p>
                          </td>
                        </tr>

                        {isExpanded && (
                          <tr className="bg-slate-50/70">
                            <td colSpan={4} className="px-6 py-4 border-t border-slate-100">
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                                <div>
                                  <div className="font-semibold text-slate-500">User Goal</div>
                                  <p className="mt-1 text-slate-800 leading-relaxed">
                                    {row.userGoal}
                                  </p>
                                </div>
                                <div>
                                  <div className="font-semibold text-slate-500">
                                    Interface Mechanism
                                  </div>
                                  <p className="mt-1 text-slate-800 leading-relaxed">
                                    {row.mechanism}
                                  </p>
                                </div>
                                <div>
                                  <div className="font-semibold text-slate-500">
                                    Measured Outcome
                                  </div>
                                  <p className="mt-1 text-slate-800 leading-relaxed">
                                    {row.outcome}
                                  </p>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
