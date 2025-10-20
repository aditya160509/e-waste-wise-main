import { useMemo } from 'react';
import { useCountUp } from '@/hooks/useCountUp';
import { Cpu, Leaf, Recycle, GraduationCap, ShieldCheck, Zap } from 'lucide-react';

type Kpi = {
  key: string;
  label: string;
  value: number;
  suffix?: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  sub?: string;
};

const KPIS: Kpi[] = [
  {
    key: 'classified',
    label: 'Devices Classified',
    value: 12340,
    suffix: '+',
    icon: Cpu,
    sub: 'Cumulative demo metric'
  },
  {
    key: 'co2',
    label: 'Potential CO₂ Savings',
    value: 28500,
    suffix: ' kg',
    icon: Leaf,
    sub: 'Illustrative estimate'
  },
  {
    key: 'centers',
    label: 'Centers Indexed',
    value: 120,
    suffix: '+',
    icon: Recycle,
    sub: 'Directory coverage'
  },
  {
    key: 'learners',
    label: 'Learners Reached',
    value: 50000,
    suffix: '+',
    icon: GraduationCap,
    sub: 'Education impact'
  },
  {
    key: 'confidence',
    label: 'Avg. Model Confidence',
    value: 92,
    suffix: '%',
    icon: ShieldCheck,
    sub: 'Rolling demo stat'
  },
  {
    key: 'speed',
    label: 'Avg. Classification Time',
    value: 1,
    suffix: 's',
    icon: Zap,
    sub: 'Fast & responsive'
  },
];

function KpiCard({ kpi }: { kpi: Kpi }) {
  const target = useMemo(() => kpi.value, [kpi.value]);
  const animated = useCountUp(target, [kpi.key]);

  const Icon = kpi.icon;
  return (
    <article className="kpi-card group relative rounded-2xl border border-white/15 bg-white/5 dark:bg-black/10 backdrop-blur-xl p-5 transition-all hover:translate-y-[-2px] hover:shadow-lg hover:shadow-emerald-500/10">
      <div className="kpi-ring pointer-events-none absolute inset-0 rounded-2xl"></div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-400/15 border border-emerald-400/30 p-2 text-emerald-200 shadow-soft">
            <Icon className="h-5 w-5" />
          </div>
          <div className="text-left">
            <div className="text-white/70 text-xs tracking-wide uppercase">{kpi.label}</div>
            <div className="mt-1 text-2xl font-bold text-white">
              {animated.toLocaleString()}
              {kpi.suffix || ''}
            </div>
          </div>
        </div>
        <div className="kpi-shine h-8 w-8 rounded-full opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
      {kpi.sub && <div className="mt-3 text-[13px] text-white/60">{kpi.sub}</div>}
    </article>
  );
}

export default function KpiCards() {
  return (
    <section aria-labelledby="kpis" className="relative">
      <div className="pointer-events-none absolute inset-0 crazy-grid opacity-[.06]" />
      <h2 id="kpis" className="sr-only">Key metrics</h2>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {KPIS.map((k) => (
            <KpiCard key={k.key} kpi={k} />
          ))}
        </div>
      </div>
    </section>
  );
}

