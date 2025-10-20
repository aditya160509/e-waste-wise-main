import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import data from '@/data/recycling_centers_in.json';

// Define the number of centres shown per page
const PAGE_SIZE = 10;

// Type inference for centre entries
type Center = {
  name: string;
  city: string;
  verified: boolean;
  address: string;
  phone: string | null;
  maps_link?: string | null;
};

// Mock accepted materials for display
const getAcceptedMaterials = (centerName: string): string[] => {
  const materials = ['Laptops', 'Smartphones', 'Tablets', 'Monitors', 'Keyboards', 'Batteries', 'Cables', 'Printers'];
  // Simple hash to consistently assign materials based on center name
  const hash = centerName.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const count = 3 + (hash % 3); // 3-5 materials per center
  return materials.slice(0, count);
};

export default function RecyclingCenters() {
  const centers: Center[] = data as Center[];
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('All');
  const [sortBy, setSortBy] = useState('name'); // 'name' or 'city'

  // Derive unique city list for the dropdown
  const cities = useMemo(() => {
    const unique = Array.from(new Set(centers.map((c) => c.city)));
    return ['All', ...unique.sort()];
  }, [centers]);

  // Filter and sort centres based on search, city, and sort preference
  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    let result = centers.filter((c) => {
      const matchSearch = !s || c.name.toLowerCase().includes(s) || c.address.toLowerCase().includes(s) || c.city.toLowerCase().includes(s);
      const matchCity = city === 'All' || c.city === city;
      return matchSearch && matchCity;
    });
    
    // Sort the results
    result.sort((a, b) => {
      if (sortBy === 'city') {
        return a.city.localeCompare(b.city) || a.name.localeCompare(b.name);
      }
      return a.name.localeCompare(b.name);
    });
    
    return result;
  }, [centers, search, city, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = page * PAGE_SIZE;
  const current = filtered.slice(start, start + PAGE_SIZE);

  const go = (delta: number) => {
    setPage((p) => {
      const next = p + delta;
      if (next < 0) return 0;
      if (next >= totalPages) return totalPages - 1;
      return next;
    });
  };

  return (
    <div className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#05070E] to-[#0C1222] text-white">
      {/* Cyberpunk overlays */}
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-grid opacity-[.06]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-aurora mix-blend-screen opacity-[.18]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 crazy-noise opacity-[.04]" />
      
      <Navbar />
      <main className="relative pt-8 pb-16">
        <section className="mx-auto max-w-4xl px-4 pt-6 text-center mb-10">
          <h1 className="mb-2 text-4xl font-semibold">
            <span className="glitch-soft bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Recycling Centers
            </span>
          </h1>
          <p className="text-white/75 max-w-3xl mx-auto">
            Find e-waste recycling centers across India. Use search and city filters to narrow down the list.
          </p>
        </section>

        <div className="max-w-4xl mx-auto px-4">
          <div className="divider"></div>
        </div>

        {/* Filters - Sticky */}
        <section className="sticky top-16 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <motion.div 
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center mb-4">
              <h2 className="font-semibold text-lg text-white">Filter Centers</h2>
            </div>
            <div className="grid md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Search by name, address or city..."
                value={search}
                onChange={(e) => {
                  setPage(0);
                  setSearch(e.target.value);
                }}
                className="rounded-lg border border-white/20 p-2 bg-white/10 text-white placeholder:text-white/50 transition-all focus:border-cyan-400 focus:bg-white/20"
              />
              <select
                value={city}
                onChange={(e) => {
                  setPage(0);
                  setCity(e.target.value);
                }}
                className="rounded-lg border border-white/20 p-2 bg-white/10 text-white transition-all focus:border-cyan-400"
              >
                {cities.map((c) => (
                  <option key={c} value={c} className="bg-slate-800 text-white">{c}</option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-white/20 p-2 bg-white/10 text-white transition-all focus:border-cyan-400"
              >
                <option value="name" className="bg-slate-800 text-white">Name A–Z</option>
                <option value="city" className="bg-slate-800 text-white">City</option>
              </select>
              <button
                onClick={() => {
                  setSearch('');
                  setCity('All');
                  setSortBy('name');
                  setPage(0);
                }}
                className="rounded-lg border border-white/20 px-4 py-2 bg-white/5 text-white hover:bg-white/10 transition-all hover:border-cyan-400"
              >
                Reset
              </button>
            </div>
            <div className="mt-3 text-sm text-white/60">
              Showing {current.length} of {filtered.length} centres (page {page + 1}/{totalPages})
            </div>
          </motion.div>
        </section>

        {/* Directory Table */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {current.length > 0 ? (
              <motion.div 
                key="results"
                className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Table Header */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-white/10 border-b border-white/10">
                  <div className="font-semibold text-white">Name</div>
                  <div className="font-semibold text-white">City</div>
                  <div className="font-semibold text-white">Accepted Materials</div>
                  <div className="font-semibold text-white">Contact</div>
                </div>
                
                {/* Table Rows */}
                <div className="divide-y divide-white/10">
                  {current.map((center, index) => {
                    const materials = getAcceptedMaterials(center.name);
                    return (
                      <motion.div 
                        key={`${center.name}-${center.city}`} 
                        className="row grid grid-cols-1 md:grid-cols-4 gap-4 p-4 cursor-pointer"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        {/* Name */}
                        <div className="text-white font-medium">{center.name}</div>
                        
                        {/* City */}
                        <div className="text-white/80">{center.city}</div>
                        
                        {/* Accepted Materials */}
                        <div className="flex flex-wrap gap-1">
                          {materials.map((material, i) => (
                            <motion.span 
                              key={i} 
                              className="chip bg-cyan-500/20 text-cyan-300"
                              whileHover={{ scale: 1.1 }}
                            >
                              {material}
                            </motion.span>
                          ))}
                        </div>
                        
                        {/* Contact */}
                        <div className="flex flex-col gap-1">
                          {center.phone && (
                            <a href={`tel:${center.phone}`} className="text-white/80 hover:text-cyan-300 text-sm transition-colors">
                              {center.phone}
                            </a>
                          )}
                          {center.maps_link && (
                            <a href={center.maps_link} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors">
                              View Map
                            </a>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="empty"
                className="text-center py-12"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-white/60 text-lg mb-2">No centers match your filters</div>
                <p className="text-white/40 text-sm">Try adjusting your search criteria or clearing filters</p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Pagination controls */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                i === page
                  ? 'bg-gradient-to-r from-cyan-500 to-emerald-400 text-white border-transparent'
                  : 'border-white/20 text-white/80 hover:bg-white/10'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
