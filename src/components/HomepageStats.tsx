type Stat = {
  value: string;
  label: string;
  note: string;
};

const STATS: Stat[] = [
  { value: '21', label: 'Directory Listings', note: 'Centers indexed' },
  { value: '8', label: 'Device Types Covered', note: 'Electronics classes' },
  { value: '15', label: 'Guides Published', note: 'Disposal & safety' },
  { value: '—', label: 'Cities Mapped', note: 'Expanding' },
];

export default function HomepageStats() {
  return (
    <section className="relative py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 transition-all hover:bg-white/10"
            >
              <div className="text-2xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-wide text-white/70 mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-white/50">
                {stat.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
