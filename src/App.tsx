/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { VersionOverviewStrip } from './components/VersionOverviewStrip';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { DesignTokensDiff } from './components/DesignTokensDiff';
import { LivePreviewStudio } from './components/LivePreviewStudio';
import { IterationChangelog } from './components/IterationChangelog';
import { generateMarkdownReport, SITES } from './data/comparisonData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('matrix');
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  useEffect(() => {
    const sectionIds = ['matrix', 'tokens', 'preview', 'changelog'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'matrix';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExportReport = () => {
    const markdown = generateMarkdownReport();
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'fairprice-redesign-comparison.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportNotice('Downloaded fairprice-redesign-comparison.md');
    setTimeout(() => setExportNotice(null), 2600);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header activeSection={activeSection} onExportReport={handleExportReport} />

      <main className="flex-1">
        <VersionOverviewStrip />
        <ComparisonMatrix />
        <DesignTokensDiff />
        <LivePreviewStudio />
        <IterationChangelog />
      </main>

      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>FairPrice Redesign Comparison · Verified across all three live URLs</div>
          <div className="flex flex-wrap items-center gap-4 font-mono">
            <a
              href={SITES.original.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              fairprice.com.sg
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={SITES.enhancedV1.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F766E] transition-colors"
            >
              fp2-enhanced.vercel.app
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={SITES.enhancedV2.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#004B93] transition-colors"
            >
              fp-enhanced-ver2.vercel.app
            </a>
          </div>
        </div>
      </footer>

      {exportNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-slate-950 text-white text-xs font-medium shadow-lg whitespace-nowrap"
        >
          {exportNotice}
        </div>
      )}
    </div>
  );
}
