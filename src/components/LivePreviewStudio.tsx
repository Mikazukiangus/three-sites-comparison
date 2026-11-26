import { useState } from 'react';
import { ExternalLink, Monitor, RotateCw, Smartphone } from 'lucide-react';
import {
  ORIGINAL_BLUEPRINT_SECTIONS,
  SITES,
  type SiteMeta,
  type VersionKey,
} from '../data/comparisonData';

type LayoutMode = 'three-up' | 'v1-vs-v2' | 'single';
type ViewportMode = 'desktop' | 'mobile';

function LiveSitePane({
  site,
  viewport,
  reloadSeed,
  onReload,
}: {
  site: SiteMeta;
  viewport: ViewportMode;
  reloadSeed: number;
  onReload: () => void;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Pane Header */}
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-xs shrink-0"
              style={{ backgroundColor: site.primaryHex }}
              aria-hidden="true"
            />
            <span className="text-xs font-bold text-slate-950 truncate">{site.label}</span>
          </div>
          <div className="mt-0.5 text-[11px] font-mono text-slate-500 truncate">
            {site.displayUrl}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {site.embeddable && (
            <button
              type="button"
              onClick={() => {
                setLoaded(false);
                onReload();
              }}
              aria-label={`Reload ${site.label}`}
              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 rounded-md transition-colors cursor-pointer"
              title="Reload live preview"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          )}
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:text-slate-950 bg-white border border-slate-200 hover:border-slate-300 rounded-md transition-colors whitespace-nowrap"
          >
            <span>Open Live</span>
            <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Pane Viewport */}
      {site.embeddable ? (
        <div className="relative bg-slate-100 h-[560px] flex justify-center overflow-hidden">
          {!loaded && (
            <div className="absolute inset-0 z-10 bg-slate-50 p-5 flex flex-col gap-3 animate-pulse">
              <div className="h-9 bg-slate-200/80 rounded-md w-full" />
              <div className="h-36 bg-slate-200/70 rounded-lg w-full" />
              <div className="grid grid-cols-3 gap-2">
                <div className="h-14 bg-slate-200/60 rounded-md" />
                <div className="h-14 bg-slate-200/60 rounded-md" />
                <div className="h-14 bg-slate-200/60 rounded-md" />
              </div>
              <div className="flex-1 bg-slate-200/50 rounded-lg" />
            </div>
          )}
          <div
            className={`h-full transition-all duration-200 bg-white ${
              viewport === 'mobile'
                ? 'w-[390px] max-w-full border-x border-slate-300 shadow-xs'
                : 'w-full'
            }`}
          >
            <iframe
              key={`${site.key}-${reloadSeed}`}
              src={site.url}
              title={`${site.label} live preview`}
              onLoad={() => setLoaded(true)}
              className="w-full h-full border-0 bg-white"
              loading="lazy"
            />
          </div>
        </div>
      ) : (
        <div className="h-[560px] bg-slate-50/70 p-5 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="pb-3.5 border-b border-slate-200">
              <div className="text-xs font-semibold text-slate-900">
                Production Site Framing Policy (X-Frame-Options: SAMEORIGIN)
              </div>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                FairPrice production blocks third-party iframe embedding for security. Below is its
                verified homepage layout structure extracted directly from the live SSR document;
                use <span className="font-semibold text-slate-900">Open Live</span> above to view
                the production storefront in a new tab.
              </p>
            </div>

            {/* Annotated Original Architecture Blueprint */}
            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Verified Homepage Stack · fairprice.com.sg</span>
                <span>Theme #1557BF · Lato</span>
              </div>

              {ORIGINAL_BLUEPRINT_SECTIONS.map((sec, idx) => (
                <div
                  key={sec.label}
                  className="bg-white border border-slate-200 rounded-lg p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-950">
                      0{idx + 1}. {sec.label}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono shrink-0">
                      {sec.tag}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{sec.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between gap-3 text-xs">
            <span className="text-slate-500">
              Compare directly with live V1 &amp; Ver2 frames alongside.
            </span>
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#1557BF] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Launch fairprice.com.sg</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export function LivePreviewStudio() {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('three-up');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [singleSite, setSingleSite] = useState<VersionKey>('enhancedV2');
  const [reloadSeeds, setReloadSeeds] = useState<Record<VersionKey, number>>({
    original: 0,
    enhancedV1: 0,
    enhancedV2: 0,
  });

  const handleReload = (key: VersionKey) => {
    setReloadSeeds((prev) => ({ ...prev, [key]: prev[key] + 1 }));
  };

  const visibleKeys: VersionKey[] =
    layoutMode === 'three-up'
      ? ['original', 'enhancedV1', 'enhancedV2']
      : layoutMode === 'v1-vs-v2'
        ? ['enhancedV1', 'enhancedV2']
        : [singleSite];

  const gridClass =
    layoutMode === 'three-up'
      ? 'grid-cols-1 xl:grid-cols-3'
      : layoutMode === 'v1-vs-v2'
        ? 'grid-cols-1 lg:grid-cols-2'
        : 'grid-cols-1';

  return (
    <section id="preview" className="py-8 sm:py-10 scroll-mt-16 border-t border-slate-200">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              03. Live Side-by-Side Preview Studio
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">
              Interact directly with the live Enhanced V1 and Enhanced Ver2 deployments side-by-side
              alongside the verified Original storefront architecture. Switch to{' '}
              <span className="font-medium text-slate-900">V1 vs Ver2 Live</span> for wider
              interactive frames.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Layout Mode Switcher */}
            <div
              role="group"
              aria-label="Preview layout mode"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              {[
                { id: 'three-up' as LayoutMode, label: 'All 3 Side-by-Side' },
                { id: 'v1-vs-v2' as LayoutMode, label: 'V1 vs Ver2 Live' },
                { id: 'single' as LayoutMode, label: 'Single Focus' },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setLayoutMode(mode.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    layoutMode === mode.id
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            {/* Viewport Switcher */}
            <div
              role="group"
              aria-label="Viewport width"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewport === 'desktop'
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewport === 'mobile'
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>
          </div>
        </div>

        {/* Single-Site Selector */}
        {layoutMode === 'single' && (
          <div className="mt-4 flex items-center gap-2">
            {(['original', 'enhancedV1', 'enhancedV2'] as VersionKey[]).map((key) => {
              const active = singleSite === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSingleSite(key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-white border-slate-200 text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {SITES[key].label}
                </button>
              );
            })}
          </div>
        )}

        {/* Preview Grid */}
        <div className={`mt-6 grid ${gridClass} gap-4`}>
          {visibleKeys.map((key) => (
            <LiveSitePane
              key={key}
              site={SITES[key]}
              viewport={viewport}
              reloadSeed={reloadSeeds[key]}
              onReload={() => handleReload(key)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
