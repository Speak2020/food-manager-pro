import React from 'react';

export function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-sky-100">
      {/* Header Skeleton */}
      <div className="bg-white border-b-4 border-black">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-200 border-2 border-black animate-pulse" />
            <div>
              <div className="h-4 w-32 bg-slate-200 animate-pulse mb-2" />
              <div className="h-3 w-24 bg-slate-200 animate-pulse" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-9 w-20 bg-slate-200 border-2 border-black animate-pulse" />
            <div className="h-9 w-9 bg-slate-200 border-2 border-black animate-pulse" />
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Continue Card Skeleton */}
        <div className="bg-slate-300 border-4 border-black h-48 mb-6 animate-pulse" />

        {/* Stats Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white border-4 border-black p-6 animate-pulse">
              <div className="h-4 w-24 bg-slate-200 mb-4" />
              <div className="h-8 w-16 bg-slate-200" />
            </div>
          ))}
        </div>

        {/* Week Cards Skeleton */}
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white border-4 border-black p-6 animate-pulse">
              <div className="h-6 w-48 bg-slate-200 mb-4" />
              <div className="h-4 w-full bg-slate-200 mb-2" />
              <div className="h-4 w-3/4 bg-slate-200" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export function PracticeExamSkeleton() {
  return (
    <div className="min-h-screen bg-sky-100">
      {/* Header Skeleton */}
      <div className="bg-white border-b-4 border-black">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="h-6 w-48 bg-slate-200 animate-pulse" />
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white border-4 border-black p-6 animate-pulse">
              <div className="h-4 w-32 bg-slate-200 mb-4" />
              <div className="h-10 w-24 bg-slate-200" />
            </div>
          ))}
        </div>

        {/* Exam Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="bg-white border-4 border-black p-6 animate-pulse">
              <div className="h-6 w-40 bg-slate-200 mb-4" />
              <div className="h-4 w-full bg-slate-200 mb-2" />
              <div className="h-4 w-3/4 bg-slate-200 mb-6" />
              <div className="h-11 w-full bg-slate-300 border-2 border-black" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export function AnalyticsSkeleton() {
  return (
    <div className="min-h-screen bg-sky-100">
      <div className="bg-white border-b-4 border-black">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="h-6 w-48 bg-slate-200 animate-pulse" />
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white border-4 border-black p-4 animate-pulse">
              <div className="h-4 w-24 bg-slate-200 mb-3" />
              <div className="h-8 w-16 bg-slate-200" />
            </div>
          ))}
        </div>

        {/* Chart Skeleton */}
        <div className="bg-white border-4 border-black p-6 animate-pulse">
          <div className="h-6 w-48 bg-slate-200 mb-6" />
          <div className="h-64 w-full bg-slate-200" />
        </div>
      </main>
    </div>
  );
}

export function WeekDetailSkeleton() {
  return (
    <div className="min-h-screen bg-sky-100">
      <div className="bg-white border-b-4 border-black">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="h-6 w-32 bg-slate-200 animate-pulse" />
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border-4 border-black p-8 mb-6 animate-pulse">
          <div className="h-8 w-64 bg-slate-200 mb-4" />
          <div className="h-4 w-96 bg-slate-200" />
        </div>

        {/* Content Area */}
        <div className="bg-white border-4 border-black p-6 animate-pulse">
          <div className="space-y-4">
            <div className="h-4 w-full bg-slate-200" />
            <div className="h-4 w-full bg-slate-200" />
            <div className="h-4 w-3/4 bg-slate-200" />
          </div>
        </div>
      </main>
    </div>
  );
}

export function FlashcardsSkeleton() {
  return (
    <div className="min-h-screen bg-sky-100">
      <div className="bg-white border-b-4 border-black">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="h-6 w-40 bg-slate-200 animate-pulse" />
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white border-4 border-black p-6 animate-pulse">
              <div className="h-6 w-32 bg-slate-200 mb-4" />
              <div className="h-4 w-48 bg-slate-200 mb-4" />
              <div className="h-2 w-full bg-slate-200" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}