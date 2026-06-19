import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function StatsCard({ label, value, icon: Icon, color = 'primary', sublabel }) {
  const colorMap = {
    primary: 'bg-primary-500/10 text-primary-400 border-primary-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    violet: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl border ${colorMap[color] || colorMap.primary}`}>
          <Icon className="h-5 w-5" />
        </div>
        <TrendingUp className="h-4 w-4 text-emerald-400 opacity-60" />
      </div>
      <div className="space-y-1">
        <p className="text-2xl font-black text-white">{value}</p>
        <p className="text-sm font-semibold text-slate-400">{label}</p>
        {sublabel && <p className="text-xs text-slate-600">{sublabel}</p>}
      </div>
    </div>
  );
}
