import { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import impactData from '@/data/impact_factors.json';
import centersData from '@/data/recycling_centers_in.json';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { prefersReducedMotion } from '@/lib/a11y';
import { useCountUp } from '@/hooks/useCountUp';
import { ExternalLink } from 'lucide-react';

type Item = {
  label: string;
  co2_kg: number;
  water_liters: number;
  energy_kwh: number;
  metals: { copper_g: number; aluminium_g: number; rare_earths_g: number };
  monetary_value_usd: number;
  global_recycling_rate_pct: number;
  lifecycle_co2_kg: number;
  hazards: string[];
  note: string;
  disposal_guidance: string;
};

type Center = {
  name: string;
  city: string;
  verified: boolean;
  address: string;
  phone?: string;
  maps_link: string;
};

// Constants for Indian household comparisons
const AVERAGE_HH_KWH_PER_MONTH = 97;
const AVERAGE_HH_SIZE = 4.4;
const URBAN_WATER_LPCD = 135;
const PER_CAPITA_CO2_TONNES = 2.0;
const ANNUAL_HH_CO2_KG = PER_CAPITA_CO2_TONNES * 1000 * AVERAGE_HH_SIZE;

// Device-type specific copy
const DEVICE_COPY: Record<string, {
  insightNote: string;
  hazards: string[];
  tips: string[];
}> = {
  'laptop_desktop': {
    insightNote: "Manufacturing and power use dominate lifecycle impact for computers.",
    hazards: [
      "Lead solder in circuit boards",
      "Lithium-ion battery fire risk"
    ],
    tips: [
      "Back up & wipe data; remove battery if possible.",
      "Hand over to an authorized recycler or brand take-back."
    ]
  },
  'mobile_tablet': {
    insightNote: "Small devices pack cobalt, lithium, and rare earths—recovery avoids new mining.",
    hazards: [
      "Lithium-ion battery puncture/fire risk",
      "Cobalt/nickel exposure if dismantled unsafely"
    ],
    tips: [
      "Turn off device; do not crush or bend.",
      "Use brand take-back or authorized e-waste collection."
    ]
  },
  'battery': {
    insightNote: "Battery recycling prevents fires and recovers critical metals.",
    hazards: [
      "Thermal runaway/fire if damaged",
      "Electrolyte leakage risk"
    ],
    tips: [
      "Tape terminals; store cool and dry.",
      "Drop at battery collection points—never in household trash."
    ]
  },
  'charger': {
    insightNote: "Small adapters contain copper and plastics; safe recycling recovers metals.",
    hazards: [
      "Mains shock hazard if damaged"
    ],
    tips: [
      "Detach from cable; coil neatly.",
      "Recycle with small e-waste at authorized sites."
    ]
  },
  'television_monitor': {
    insightNote: "Screens have higher energy use; flat panels contain indium and rare earths.",
    hazards: [
      "Broken glass / phosphor dust (older displays)",
      "Large Li-ion packs in some models"
    ],
    tips: [
      "Do not dismantle; avoid screen pressure.",
      "Schedule pickup or drop-off at authorized centers."
    ]
  },
  'audio_devices': {
    insightNote: "Magnets and copper coils are recoverable; batteries need safe handling.",
    hazards: [
      "Button-cell battery ingestion risk"
    ],
    tips: [
      "Remove batteries if accessible.",
      "Recycle with small electronics collection."
    ]
  },
  'wearables_accessories': {
    insightNote: "Very small batteries and rare earth magnets—never trash; always recycle.",
    hazards: [
      "Coin-cell and Li-ion fire/ingestion risk"
    ],
    tips: [
      "Place in a sealed pouch; take to e-waste/battery bins."
    ]
  },
  'peripherals': {
    insightNote: "Keyboards, mice, and drives contain plastics and copper—easy to refurbish or recycle.",
    hazards: [
      "Data leakage risk for USB/HDDs"
    ],
    tips: [
      "Wipe or destroy data-bearing parts.",
      "Bundle cables; recycle with small e-waste."
    ]
  },
  'other': {
    insightNote: "Handle unknown devices carefully; avoid damage to batteries or screens.",
    hazards: [
      "Potential battery or mercury-lamp risks"
    ],
    tips: [
      "Do not crush; deliver to authorized collection."
    ]
  }
};

export default function Demo() {
  const list: Item[] = impactData as Item[];
  const centers: Center[] = centersData as Center[];
  const labels = useMemo(() => list.map((i) => i.label), [list]);
  
  const [selectedLabel, setSelectedLabel] = useState<string>('');
  const [activeLabel, setActiveLabel] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const metrics = useMemo(() => {
    if (!activeLabel) return null;
    return list.find((i) => i.label === activeLabel) ?? null;
  }, [list, activeLabel]);

  // Confetti when battery is selected
  useEffect(() => {
    if (activeLabel === 'battery' && !prefersReducedMotion()) {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }
  }, [activeLabel]);

  const prettyLabel = (l: string) => {
    const map: Record<string, string> = {
      laptop_desktop: 'Laptop / Desktop',
      mobile_tablet: 'Mobile / Tablet',
      battery: 'Battery',
      charger: 'Charger',
      television_monitor: 'Television / Monitor',
      audio_devices: 'Audio Devices',
      wearables_accessories: 'Wearables / Accessories',
      peripherals: 'Peripherals',
      other: 'Other',
    };
    return map[l] ?? l.replaceAll('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  };

  const handleGetImpactData = async () => {
    if (!selectedLabel) {
      setError('Please choose a device type.');
      return;
    }
    
    setError(null);
    setIsLoading(true);
    
    // Simulate loading shimmer
    setTimeout(() => {
      setActiveLabel(selectedLabel);
      setIsLoading(false);
    }, 600);
  };

  const handleReset = () => {
    setSelectedLabel('');
    setActiveLabel(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getComparison = (key: string, value: number) => {
    switch (key) {
      case 'energy_kwh':
        const months = (value / AVERAGE_HH_KWH_PER_MONTH).toFixed(1);
        return `≈ ${months} months of an average Indian household's electricity use.`;
      case 'water_l':
        const days = (value / (URBAN_WATER_LPCD * AVERAGE_HH_SIZE)).toFixed(1);
        return `≈ ${days} days of water for an average urban household.`;
      case 'lifecycle_co2_kg':
        const percent = Math.round((value / ANNUAL_HH_CO2_KG) * 100);
        return `≈ ${percent}% of a household's annual CO₂.`;
      default:
        return '';
    }
  };

  return (
    <div className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#05070E] to-[#0F192E] text-white">
      {/* Cyberpunk overlays */}
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-grid opacity-[.06]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-aurora mix-blend-screen opacity-[.18]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-noise opacity-[.04]" />
      
      <Navbar />
      <main className="relative py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section 1: Device Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 mb-12"
          >
            <h2 className="text-2xl font-semibold mb-2">
              <span className="glitch-soft bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Select your device type
              </span>
            </h2>
            <p className="text-white/70 mb-6">
              View impact and disposal insights instantly.
            </p>
            
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-500/30 text-red-200 text-sm">
                {error}
              </div>
            )}
            
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-1">
                <label htmlFor="device-select" className="block mb-2 text-sm text-white/60">
                  Choose device type
                </label>
                <select
                  id="device-select"
                  value={selectedLabel}
                  onChange={(e) => setSelectedLabel(e.target.value)}
                  className="w-full p-3 rounded-lg border border-white/20 bg-white/10 text-white"
                >
                  <option value="" className="bg-slate-800 text-white">Select a device...</option>
                  {labels.map((l) => (
                    <option key={l} value={l} className="bg-slate-800 text-white">
                      {prettyLabel(l)}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={handleGetImpactData}
                disabled={isLoading}
                className="btn-primary px-6 py-3 font-semibold disabled:opacity-50 transition-opacity flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Loading...
                  </>
                ) : (
                  'Get Impact Data'
                )}
              </button>
            </div>
            
            {activeLabel && (
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 text-sm text-white/60 hover:text-white/80 underline"
              >
                Reset selection
              </button>
            )}
          </motion.div>

          {/* Divider */}
          {activeLabel && <div className="divider"></div>}

          {/* Results sections - only show when data is loaded */}
          {activeLabel && metrics && (
            <>
              {/* Section 2: Impact Overview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 mb-12"
              >
                <h3 className="text-xl font-semibold mb-6 text-white">
                  Impact Overview
                </h3>
                
                {/* 2x3 Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  <MetricCard
                    title="CO₂"
                    value={metrics.co2_kg}
                    unit="kg"
                    comparison={getComparison('co2_kg', metrics.co2_kg)}
                    color="emerald"
                    delay={0}
                  />
                  <MetricCard
                    title="Water"
                    value={metrics.water_liters}
                    unit="L"
                    comparison={getComparison('water_l', metrics.water_liters)}
                    color="sky"
                    delay={100}
                  />
                  <MetricCard
                    title="Energy"
                    value={metrics.energy_kwh}
                    unit="kWh"
                    comparison={getComparison('energy_kwh', metrics.energy_kwh)}
                    color="indigo"
                    delay={200}
                  />
                  <MetricCard
                    title="Copper"
                    value={metrics.metals.copper_g}
                    unit="g"
                    color="amber"
                    delay={300}
                  />
                  <MetricCard
                    title="Aluminium"
                    value={metrics.metals.aluminium_g}
                    unit="g"
                    color="slate"
                    delay={400}
                  />
                  <MetricCard
                    title="Rare Earths"
                    value={metrics.metals.rare_earths_g}
                    unit="g"
                    color="purple"
                    delay={500}
                  />
                </div>
                
                {/* Lifecycle CO₂ - wide pill */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 }}
                  className="bg-rose-50/10 border border-rose-500/20 rounded-xl p-4 mb-6"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-xs font-medium text-rose-200/80 mb-1">Lifecycle CO₂</div>
                      <div className="text-2xl font-bold font-mono text-rose-200">
                        <CountUpNumber value={metrics.lifecycle_co2_kg} /> kg
                      </div>
                    </div>
                    <div className="text-right text-xs text-rose-200/60">
                      {getComparison('lifecycle_co2_kg', metrics.lifecycle_co2_kg)}
                    </div>
                  </div>
                </motion.div>
                
                {/* Insight Note */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.7 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-4"
                >
                  <div className="text-sm text-white/90">
                    {DEVICE_COPY[activeLabel]?.insightNote || 'Device impact information available.'}
                  </div>
                </motion.div>
              </motion.div>

              {/* Section 3: Recycling & Disposal */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6"
              >
                <h3 className="text-xl font-semibold mb-6 text-white">
                  Recycling & Disposal
                </h3>
                
                {/* Hazards */}
                <div className="mb-6">
                  <h4 className="text-lg font-medium text-white mb-3 flex items-center gap-2">
                    ⚠️ Hazards
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-white/80">
                    {(DEVICE_COPY[activeLabel]?.hazards || []).map((hazard, i) => (
                      <li key={i} className="text-sm">{hazard}</li>
                    ))}
                  </ul>
                </div>
                
                {/* Disposal Tips */}
                <div className="mb-6">
                  <h4 className="text-lg font-medium text-white mb-3 flex items-center gap-2">
                    ♻️ Disposal Tips
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-white/80">
                    {(DEVICE_COPY[activeLabel]?.tips || []).map((tip, i) => (
                      <li key={i} className="text-sm">{tip}</li>
                    ))}
                  </ul>
                </div>
                
                {/* Nearby Centers */}
                <div>
                  <h4 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                    🏭 Nearby Authorized Centers
                  </h4>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                    className="space-y-3"
                  >
                    {centers.slice(0, 6).map((center, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.3 + (i * 0.05) }}
                        className="row flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 transition-all group"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-white truncate">{center.name}</span>
                            <span className="text-white/60">•</span>
                            <span className="text-white/60 text-sm">{center.city}</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {['Electronics', 'Batteries', 'Metals'].map((material) => (
                              <span
                                key={material}
                                className="chip bg-cyan-500/20 text-cyan-300"
                              >
                                {material}
                              </span>
                            ))}
                          </div>
                        </div>
                        <a
                          href={center.maps_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-3 flex items-center gap-1 px-3 py-1.5 text-sm bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors group-hover:border-white/30"
                        >
                          <ExternalLink className="w-3 h-3" />
                          View Map
                        </a>
                      </motion.div>
                    ))}
                    {centers.length === 0 && (
                      <div className="text-center py-8 text-white/60">
                        No centers available for this device.
                      </div>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function MetricCard({ 
  title, 
  value, 
  unit, 
  comparison, 
  color, 
  delay 
}: { 
  title: string; 
  value: number; 
  unit: string; 
  comparison?: string; 
  color: string; 
  delay: number; 
}) {
  const colorClasses: Record<string, string> = {
    emerald: 'bg-emerald-50/10 border-emerald-500/20 text-emerald-200',
    sky: 'bg-sky-50/10 border-sky-500/20 text-sky-200',
    indigo: 'bg-indigo-50/10 border-indigo-500/20 text-indigo-200',
    amber: 'bg-amber-50/10 border-amber-500/20 text-amber-200',
    slate: 'bg-slate-50/10 border-slate-500/20 text-slate-200',
    purple: 'bg-purple-50/10 border-purple-500/20 text-purple-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: delay / 1000 }}
      className={`rounded-xl p-4 border ${colorClasses[color] || colorClasses.slate}`}
    >
      <div className="text-xs font-medium opacity-80 mb-1">{title}</div>
      <div className="text-2xl font-bold font-mono mb-2">
        <CountUpNumber value={value} />
        <span className="text-lg ml-1">{unit}</span>
      </div>
      {comparison && (
        <div className="text-xs opacity-60 leading-relaxed">
          {comparison}
        </div>
      )}
    </motion.div>
  );
}

function CountUpNumber({ value }: { value: number }) {
  const animatedValue = useCountUp(value, [value]);
  return <>{animatedValue.toLocaleString()}</>;
}
