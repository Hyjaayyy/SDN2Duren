import React, { useState, useEffect, useRef } from 'react';
import { useInView, motion } from 'framer-motion';
import { Trophy, Award, Medal, CheckCircle2 } from 'lucide-react';
import { useSchoolSettings } from '../contexts/SettingsContext';

function Counter({ target, duration = 1.2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(target, 10);
      if (start === end || isNaN(end)) return;
      const totalMs = duration * 1000;
      const step = Math.max(Math.ceil(end / (totalMs / 16)), 1);
      const timer = setInterval(() => {
        start += step;
        if (start >= end) { clearInterval(timer); setCount(end); }
        else setCount(start);
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats({ lang }) {
  const { settings } = useSchoolSettings();

  const stats = [
    { id: 1, target: settings?.stat_1_value ?? 15, suffix: "+", label: settings?.stat_1_label || 'Prestasi Internasional', icon: Trophy, bg: "bg-amber-50 border-amber-200", iconColor: "text-amber-500 shadow-amber-100" },
    { id: 2, target: settings?.stat_2_value ?? 120, suffix: "+", label: settings?.stat_2_label || 'Juara Nasional', icon: Award, bg: "bg-blue-50 border-blue-200", iconColor: "text-blue-500 shadow-blue-100" },
    { id: 3, target: settings?.stat_3_value ?? 85, suffix: "+", label: settings?.stat_3_label || 'Tingkat Provinsi', icon: Medal, bg: "bg-sky-50 border-sky-200", iconColor: "text-sky-500 shadow-sky-100" },
    { id: 4, target: settings?.stat_4_value ?? 200, suffix: "+", label: settings?.stat_4_label || 'Tingkat Kota', icon: CheckCircle2, bg: "bg-emerald-50 border-emerald-200", iconColor: "text-emerald-500 shadow-emerald-100" }
  ];

  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`flex flex-col items-center justify-center p-6 rounded-2xl border text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${stat.bg}`}
              >
                <div className={`p-3 rounded-full bg-white shadow-md mb-4 ${stat.iconColor}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 tracking-tight flex items-baseline justify-center">
                  <Counter target={stat.target} />
                  <span className="text-primary-500 ml-0.5">{stat.suffix}</span>
                </div>
                <p className="mt-2 text-sm sm:text-base font-semibold text-slate-600 leading-snug">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
