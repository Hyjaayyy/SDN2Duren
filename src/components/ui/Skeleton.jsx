import React from 'react';

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`animate-pulse bg-slate-200 rounded-3xl ${className}`} />
  );
}

export function SkeletonNewsCard() {
  return (
    <div className="bg-slate-100 rounded-3xl overflow-hidden animate-pulse">
      <div className="h-52 bg-slate-200" />
      <div className="p-6 space-y-3">
        <div className="h-3 bg-slate-200 rounded-full w-1/3" />
        <div className="h-5 bg-slate-200 rounded-full w-3/4" />
        <div className="h-4 bg-slate-200 rounded-full w-full" />
        <div className="h-4 bg-slate-200 rounded-full w-5/6" />
      </div>
    </div>
  );
}

export function SkeletonProgramCard() {
  return (
    <div className="bg-slate-100 rounded-3xl p-6 animate-pulse flex flex-col items-center space-y-4">
      <div className="h-14 w-14 bg-slate-200 rounded-2xl" />
      <div className="h-5 bg-slate-200 rounded-full w-2/3" />
      <div className="h-4 bg-slate-200 rounded-full w-full" />
      <div className="h-4 bg-slate-200 rounded-full w-5/6" />
    </div>
  );
}

export function SkeletonGalleryCard() {
  return <div className="aspect-square bg-slate-200 rounded-3xl animate-pulse" />;
}

export function SkeletonText({ lines = 3, className = '' }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 bg-slate-200 rounded-full animate-pulse"
          style={{ width: `${100 - i * 10}%` }}
        />
      ))}
    </div>
  );
}
