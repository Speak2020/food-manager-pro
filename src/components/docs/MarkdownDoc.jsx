import React from 'react';
import ReactMarkdown from 'react-markdown';

const components = {
  h1: ({ children }) => (
    <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 mt-8 mb-4 first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-xl sm:text-2xl font-black text-[#2E0854] dark:text-purple-300 mt-9 mb-3 pb-2 border-b-2 border-slate-200 dark:border-slate-700">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-6 mb-2">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-base font-bold text-slate-800 dark:text-slate-200 mt-5 mb-2">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 mb-3">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-5 space-y-1.5 mb-4 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-5 space-y-1.5 mb-4 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-bold text-slate-900 dark:text-slate-100">{children}</strong>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-[#5B21B6] dark:text-purple-300 underline font-medium"
    >
      {children}
    </a>
  ),
  hr: () => <hr className="my-8 border-t-2 border-slate-200 dark:border-slate-700" />,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-[#5B21B6] bg-purple-50 dark:bg-slate-800 pl-4 py-2 my-4 text-sm text-slate-700 dark:text-slate-300">
      {children}
    </blockquote>
  ),
  pre: ({ children }) => (
    <pre className="bg-slate-900 text-slate-100 border-2 border-black rounded-md p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed mb-4">
      {children}
    </pre>
  ),
  code: ({ className, children }) =>
    className ? (
      <code className="font-mono text-inherit">{children}</code>
    ) : (
      <code className="bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded px-1.5 py-0.5 text-[0.85em] font-mono text-[#2E0854] dark:text-purple-200">
        {children}
      </code>
    )
};

export default function MarkdownDoc({ markdown }) {
  return (
    <div className="break-words">
      <ReactMarkdown components={components}>{markdown}</ReactMarkdown>
    </div>
  );
}