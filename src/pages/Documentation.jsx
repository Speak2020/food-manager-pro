import React, { useState } from 'react';
import { BookOpen, FileText, Sparkles, Download } from 'lucide-react';
import documentationMd from '@/content/docs/documentation.md?raw';
import readmeMd from '@/content/docs/readme.md?raw';
import promptsMd from '@/content/docs/prompts.md?raw';
import MarkdownDoc from '@/components/docs/MarkdownDoc';
import DownloadPdfButton from '@/components/docs/DownloadPdfButton';
import { downloadMarkdownAsPdf } from '@/lib/markdownToPdf';
import { Button } from '@/components/ui/button';

const TABS = [
  {
    id: 'documentation',
    label: 'Documentation',
    icon: BookOpen,
    markdown: documentationMd,
    title: 'Food Manager Pro - Complete Documentation',
    fileName: 'Food-Manager-Pro-Documentation.pdf'
  },
  {
    id: 'readme',
    label: 'README',
    icon: FileText,
    markdown: readmeMd,
    title: 'Food Manager Pro - README',
    fileName: 'Food-Manager-Pro-README.pdf'
  },
  {
    id: 'prompts',
    label: 'Prompts',
    icon: Sparkles,
    markdown: promptsMd,
    title: 'Food Manager Pro - Prompts',
    fileName: 'Food-Manager-Pro-Prompts.pdf'
  }
];

const ALL_MARKDOWN = [documentationMd, readmeMd, promptsMd].join('\n\n---\n\n');

export default function Documentation() {
  const [activeId, setActiveId] = useState('documentation');
  const active = TABS.find((tab) => tab.id === activeId) || TABS[0];

  const handleDownloadAll = () => {
    downloadMarkdownAsPdf(ALL_MARKDOWN, {
      title: 'Food Manager Pro - Complete Documentation Set',
      subtitle: 'Documentation, README, and Prompts',
      fileName: 'Food-Manager-Pro-Complete-Docs.pdf'
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F3FF] dark:bg-slate-900 px-4 py-6 sm:py-10">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-slate-800 border-4 border-black rounded-lg shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-5 sm:p-6 mb-6">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100">
            App Documentation
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Every feature, how to use it, the data model, the backend API, and the
            prompts used to build and document this app.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            <DownloadPdfButton
              markdown={active.markdown}
              title={active.title}
              subtitle="Food Manager Pro"
              fileName={active.fileName}
              label={`Download ${active.label} PDF`}
            />
            <Button
              onClick={handleDownloadAll}
              variant="outline"
              className="border-2 border-black font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
            >
              <Download className="w-4 h-4 mr-2" />
              Download all three
            </Button>
          </div>
        </div>

        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveId(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-md border-2 border-black font-bold text-sm whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#2E0854] text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="bg-white dark:bg-slate-800 border-4 border-black rounded-lg shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-5 sm:p-8">
          <MarkdownDoc markdown={active.markdown} />
        </div>
      </div>
    </div>
  );
}