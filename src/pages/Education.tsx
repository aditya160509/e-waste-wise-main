'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const SECTIONS = [
  {
    key: 'global',
    label: 'Global Perspective',
    items: [
      {
        title: 'Only 22% recycled globally',
        body: 'Globally, only about 22% of electronic waste is formally recycled, far below the UN target of 50% by 2030.',
      },
      {
        title: 'Opportunity to recover value',
        body: 'Scaling formal collection unlocks metals and reduces environmental harm.',
      },
    ],
  },
  {
    key: 'energy',
    label: 'Energy & Resource Savings',
    items: [
      {
        title: 'Aluminium: 95% energy savings',
        body: 'Recycling 1 ton of aluminium saves ~14,000 kWh (≈95% less than making virgin metal).',
      },
      {
        title: 'Mining pressure drops',
        body: 'Recycling reduces bauxite ore demand by up to 8 tons per ton of metal recovered.',
      },
    ],
  },
  {
    key: 'devices',
    label: 'Device Footprints & Choices',
    items: [
      {
        title: 'Laptops: 200–300 kg CO₂e',
        body: 'Most of the impact is from production; extending lifespan and refurbishing cuts emissions significantly.',
      },
      {
        title: 'Refurbish over new',
        body: 'Buying refurbished avoids ~254 kg CO₂e vs a new device.',
      },
    ],
  },
  {
    key: 'india',
    label: 'India: Reality & Progress',
    items: [
      {
        title: 'Informal sector dominance',
        body: 'Over 90% of e-waste is processed informally, posing health and pollution risks.',
      },
      {
        title: 'Policy & take-back success',
        body: 'Brand take-back and EPR initiatives are improving formal collection and recycling.',
      },
    ],
  },
];


export default function Education() {
  const [active, setActive] = useState('global');
  const section = SECTIONS.find(s => s.key === active);
  
  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#05070E] to-[#0C1222] text-white">
      {/* Cyberpunk overlays */}
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-grid opacity-[.06]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-aurora mix-blend-screen opacity-[.18]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-noise opacity-[.04]" />
      
      <Navbar />
      <section className="relative mx-auto max-w-4xl px-4 pt-10 text-center">
        <h1 className="mb-2 text-4xl font-semibold">
          <span className="glitch-soft bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Education
          </span>
        </h1>
        <p className="text-white/75">Explore concise insights. Choose a topic to focus.</p>
      </section>
      
      <div className="relative max-w-4xl mx-auto px-4">
        <div className="divider"></div>
      </div>
      
      <section className="relative mx-auto max-w-5xl px-4 py-10">
        <div className="mb-6 flex flex-wrap gap-2">
          {SECTIONS.map(s => (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              className={`rounded-full px-4 py-2 text-sm transition-all ${
                active === s.key
                  ? 'bg-gradient-to-r from-cyan-500 to-emerald-400 text-[#051016]'
                  : 'bg-white/5 text-white/80 hover:bg-white/10'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        
        <div className="grid gap-4 sm:grid-cols-2">
          {section?.items.map((it, i) => (
            <article
              key={i}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 text-white/90 transition-all hover:bg-white/10 hover:shadow-lg"
            >
              <h3 className="mb-2 text-lg font-semibold">{it.title}</h3>
              <p className="text-white/75">{it.body}</p>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
