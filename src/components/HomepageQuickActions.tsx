import { ArrowRight } from 'lucide-react';

type Action = {
  title: string;
  description: string;
  cta: string;
  href: string;
};

const ACTIONS: Action[] = [
  {
    title: 'Try the Classifier',
    description: 'Pick a device type to see its impact and get proper disposal guidance.',
    cta: 'Open demo',
    href: '/demo',
  },
  {
    title: 'Prediction Lab',
    description: 'Adjust scenarios to explore jobs, CO₂, diversion, and recovery outcomes.',
    cta: 'Explore scenarios',
    href: '/prediction-lab',
  },
  {
    title: 'Education',
    description: 'Global perspective, energy savings, device footprints, and India\'s reality.',
    cta: 'Start learning',
    href: '/education',
  },
];

export default function HomepageQuickActions() {
  return (
    <section className="relative py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIONS.map((action) => (
            <a
              key={action.title}
              href={action.href}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 transition-all hover:bg-white/10 group"
            >
              <h3 className="text-lg font-semibold text-white mb-2">
                {action.title}
              </h3>
              <p className="text-sm text-white/70 mb-4">
                {action.description}
              </p>
              <span className="inline-flex items-center gap-1 text-sm text-cyan-400 group-hover:gap-2 transition-all">
                {action.cta}
                <ArrowRight className="h-3 w-3" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
