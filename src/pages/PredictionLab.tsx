'use client';
import { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const SCENARIOS = {
  collection: {
    key: 'collection',
    label: 'Collection Expansion',
    baseline: { jobs: 1200, co2: 10, econ: 50, diverted: 12 },
    compute: (x: number) => ({
      jobs: 1200 + 40 * x,
      co2: 10 + 2.5 * x,
      econ: 50 + 5 * x,
      diverted: Math.min(12 + 0.65 * x, 85)
    }),
  },
  automation: {
    key: 'automation',
    label: 'Recycling Automation',
    baseline: { jobs: 900, co2: 18, econ: 80, diverted: 10 },
    compute: (x: number) => ({
      jobs: 900 + 20 * x,
      co2: 18 + 3.5 * x,
      econ: 80 + 7 * x,
      diverted: Math.min(10 + 0.5 * x, 80)
    }),
  },
  repair: {
    key: 'repair',
    label: 'Repair & Refurbish Programs',
    baseline: { jobs: 1500, co2: 22, econ: 60, diverted: 14 },
    compute: (x: number) => ({
      jobs: 1500 + 45 * x,
      co2: 22 + 3.0 * x,
      econ: 60 + 4.5 * x,
      diverted: Math.min(14 + 0.55 * x, 85)
    }),
  },
  smartcity: {
    key: 'smartcity',
    label: 'Smart City Integration',
    baseline: { jobs: 800, co2: 15, econ: 40, diverted: 11 },
    compute: (x: number) => ({
      jobs: 800 + 30 * x,
      co2: 15 + 2.0 * x,
      econ: 40 + 3.5 * x,
      diverted: Math.min(11 + 0.5 * x, 78)
    }),
  },
};

function fmt(n: number, suffix = '') {
  return `${Math.round(n).toLocaleString()}${suffix}`;
}

// Animated counter component
function AnimatedNumber({ value, suffix = '', duration = 0.5 }: { value: number; suffix?: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState(value);
  
  useEffect(() => {
    let startTime: number;
    let startValue = displayValue;
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      
      const current = startValue + (value - startValue) * progress;
      setDisplayValue(current);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value, duration]);
  
  return <>{fmt(displayValue, suffix)}</>;
}

// Get dynamic insights based on scenario and intensity
function getInsight(scenarioKey: string, intensity: number, predicted: any): string {
  const insights = {
    collection: {
      low: `At ${intensity}% intensity, collection expansion creates modest job growth and environmental benefits.`,
      medium: `At ${intensity}% intensity, collection expansion significantly boosts employment and waste recovery.`,
      high: `At ${intensity}% intensity, collection expansion could create ${Math.round(predicted.jobs).toLocaleString()} jobs and divert ${fmt(predicted.diverted, '%')} of e-waste.`
    },
    automation: {
      low: `At ${intensity}% intensity, automation improves efficiency while maintaining job opportunities.`,
      medium: `At ${intensity}% intensity, recycling automation could recover ₹${fmt(predicted.econ, ' crore')} in materials.`,
      high: `At ${intensity}% intensity, automation maximizes material recovery and reduces processing costs significantly.`
    },
    repair: {
      low: `At ${intensity}% intensity, repair programs provide community-level environmental benefits.`,
      medium: `At ${intensity}% intensity, refurbish programs create ${Math.round(predicted.jobs).toLocaleString()} jobs while reducing emissions.`,
      high: `At ${intensity}% intensity, repair programs could prevent ${fmt(predicted.co2, ' kt')} CO₂ emissions annually.`
    },
    smartcity: {
      low: `At ${intensity}% intensity, smart city integration provides foundational infrastructure benefits.`,
      medium: `At ${intensity}% intensity, smart systems optimize collection routes and processing efficiency.`,
      high: `At ${intensity}% intensity, smart city integration creates comprehensive waste management ecosystems.`
    }
  };
  
  const level = intensity < 35 ? 'low' : intensity < 70 ? 'medium' : 'high';
  return insights[scenarioKey as keyof typeof insights]?.[level] || '';
}

export default function PredictionLab() {
  const [scenarioKey, setScenarioKey] = useState('collection');
  const [intensity, setIntensity] = useState(35);
  const [showComparison, setShowComparison] = useState(false);
  const scenario = SCENARIOS[scenarioKey as keyof typeof SCENARIOS];
  const predicted = useMemo(() => scenario.compute(intensity), [scenario, intensity]);
  
  // Calculate percentage changes
  const percentageChanges = useMemo(() => {
    const baseline = scenario.baseline;
    return {
      jobs: ((predicted.jobs - baseline.jobs) / baseline.jobs * 100),
      co2: ((predicted.co2 - baseline.co2) / baseline.co2 * 100),
      econ: ((predicted.econ - baseline.econ) / baseline.econ * 100),
      diverted: ((predicted.diverted - baseline.diverted) / baseline.diverted * 100)
    };
  }, [predicted, scenario.baseline]);
  
  // Get insight text
  const insight = useMemo(() => getInsight(scenarioKey, intensity, predicted), [scenarioKey, intensity, predicted]);
  
  // Calculate comparison data for all scenarios
  const comparisonData = useMemo(() => {
    return Object.values(SCENARIOS).map(s => ({
      key: s.key,
      label: s.label,
      predicted: s.compute(intensity)
    }));
  }, [intensity]);

  return (
    <div className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#05070E] to-[#0C1222] text-white">
      {/* Cyberpunk overlays */}
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-grid opacity-[.06]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-aurora mix-blend-screen opacity-[.18]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-noise opacity-[.04]" />
      
      <Navbar />
      <main className="relative min-h-screen text-white">
        <section className="mx-auto max-w-4xl px-4 pt-10 text-center">
          <h1 className="mb-2 text-4xl font-semibold">
            <span className="glitch-soft bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Prediction Lab
            </span>
          </h1>
          <p className="text-white/75">
            Explore different e-waste scenarios and predict their impact on jobs, environment, and economy.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-10 text-white">
          <div className="mb-5 flex flex-wrap gap-2 justify-between items-center">
            <div className="flex flex-wrap gap-2">
              {Object.values(SCENARIOS).map(s => (
                <button
                  key={s.key}
                  onClick={() => setScenarioKey(s.key)}
                  className={`rounded-full px-4 py-2 text-sm transition-all ${
                    scenarioKey === s.key
                      ? 'bg-gradient-to-r from-cyan-500 to-emerald-400 text-[#061018]'
                      : 'bg-white/5 text-white/80 hover:bg-white/10'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowComparison(!showComparison)}
              className={`rounded-full px-4 py-2 text-sm transition-all border ${
                showComparison
                  ? 'bg-gradient-to-r from-cyan-500 to-emerald-400 text-[#061018] border-transparent'
                  : 'border-white/20 text-white/80 hover:bg-white/10'
              }`}
            >
              {showComparison ? 'Hide Comparison' : 'Compare Scenarios'}
            </button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6">
            <div className="mb-6 flex items-center justify-between gap-4 text-sm text-white/80">
              <div>
                <div className="text-white/70">Intensity</div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={intensity}
                  onChange={(e) => setIntensity(parseInt(e.target.value))}
                  className="mt-2 w-64 accent-cyan-400"
                />
              </div>
              <div className="text-right">
                <div>
                  Selected: <span className="font-medium text-white">{intensity}%</span>
                </div>
              </div>
            </div>

            {!showComparison ? (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                  <h3 className="mb-2 text-sm uppercase tracking-wide text-white/60">Baseline</h3>
                  <ul className="space-y-1 text-white/85">
                    <li>
                      Jobs Created: <b>{fmt(scenario.baseline.jobs)}</b>
                    </li>
                    <li>
                      CO₂ Pollution Reduced: <b>{fmt(scenario.baseline.co2, ' kt')}</b>
                    </li>
                    <li>
                      Economic Recovery: <b>₹ {fmt(scenario.baseline.econ, ' crore')}</b>
                    </li>
                    <li>
                      E-waste Diverted: <b>{fmt(scenario.baseline.diverted, ' %')}</b>
                    </li>
                  </ul>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                  <h3 className="mb-2 text-sm uppercase tracking-wide text-white/60">Predicted</h3>
                  <ul className="space-y-2 text-white">
                    <li className="flex justify-between items-center">
                      <span>Jobs Created:</span>
                      <div className="text-right">
                        <b><AnimatedNumber value={predicted.jobs} /></b>
                        <span className={`ml-2 text-xs px-1.5 py-0.5 rounded ${
                          percentageChanges.jobs > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                        }`}>
                          {percentageChanges.jobs > 0 ? '+' : ''}{percentageChanges.jobs.toFixed(0)}%
                        </span>
                      </div>
                    </li>
                    <li className="flex justify-between items-center">
                      <span>CO₂ Pollution Reduced:</span>
                      <div className="text-right">
                        <b><AnimatedNumber value={predicted.co2} suffix=" kt" /></b>
                        <span className={`ml-2 text-xs px-1.5 py-0.5 rounded ${
                          percentageChanges.co2 > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                        }`}>
                          {percentageChanges.co2 > 0 ? '+' : ''}{percentageChanges.co2.toFixed(0)}%
                        </span>
                      </div>
                    </li>
                    <li className="flex justify-between items-center">
                      <span>Economic Recovery:</span>
                      <div className="text-right">
                        <b>₹ <AnimatedNumber value={predicted.econ} suffix=" crore" /></b>
                        <span className={`ml-2 text-xs px-1.5 py-0.5 rounded ${
                          percentageChanges.econ > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                        }`}>
                          {percentageChanges.econ > 0 ? '+' : ''}{percentageChanges.econ.toFixed(0)}%
                        </span>
                      </div>
                    </li>
                    <li className="flex justify-between items-center">
                      <span>E-waste Diverted:</span>
                      <div className="text-right">
                        <b><AnimatedNumber value={predicted.diverted} suffix=" %" /></b>
                        <span className={`ml-2 text-xs px-1.5 py-0.5 rounded ${
                          percentageChanges.diverted > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                        }`}>
                          {percentageChanges.diverted > 0 ? '+' : ''}{percentageChanges.diverted.toFixed(0)}%
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                <h3 className="mb-4 text-lg font-semibold text-white">Scenario Comparison at {intensity}% Intensity</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-2 text-white/80">Scenario</th>
                        <th className="text-right py-2 text-white/80">Jobs</th>
                        <th className="text-right py-2 text-white/80">CO₂ Reduced</th>
                        <th className="text-right py-2 text-white/80">Economic Value</th>
                        <th className="text-right py-2 text-white/80">Waste Diverted</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {comparisonData.map((item) => (
                        <tr key={item.key} className={scenarioKey === item.key ? 'bg-cyan-500/10' : ''}>
                          <td className="py-2 text-white font-medium">{item.label}</td>
                          <td className="text-right py-2 text-white">{fmt(item.predicted.jobs)}</td>
                          <td className="text-right py-2 text-white">{fmt(item.predicted.co2, ' kt')}</td>
                          <td className="text-right py-2 text-white">₹ {fmt(item.predicted.econ, ' crore')}</td>
                          <td className="text-right py-2 text-white">{fmt(item.predicted.diverted, ' %')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Dynamic Insight */}
            {!showComparison && insight && (
              <motion.div 
                className="mt-4 p-4 rounded-lg bg-gradient-to-r from-cyan-500/10 to-emerald-400/10 border border-cyan-500/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={`${scenarioKey}-${intensity}`}
              >
                <p className="text-cyan-100 text-sm italic">{insight}</p>
              </motion.div>
            )}

            <div className="mt-6 text-right">
              <button
                onClick={() => setIntensity(35)}
                className="rounded-full border border-white/20 px-4 py-2 text-white/80 hover:bg-white/10 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}