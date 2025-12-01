import React, { useState, useMemo } from 'react';
import FilterBar from '../components/FilterBar';
import NGOGrid from '../components/NGOGrid';
import { useData } from '../store/DataContext';
import { Search, Filter, LayoutGrid } from 'lucide-react';

const Directory = () => {
  const { ngos } = useData();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Only show verified NGOs to the public
  const verifiedNGOs = useMemo(() => ngos.filter(ngo => ngo.verified), [ngos]);

  // Compute categories from verified NGOs
  const allCategories = useMemo(() => ["All", ...Array.from(new Set(verifiedNGOs.flatMap(ngo => ngo.categories || [])))].sort(), [verifiedNGOs]);

  const filteredNGOs = useMemo(() => {
    let filtered = verifiedNGOs;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(ngo => ngo.categories?.includes(selectedCategory));
    }
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(ngo => 
        ngo.name.toLowerCase().includes(query) || 
        ngo.description.toLowerCase().includes(query) ||
        (ngo.categories && ngo.categories.some(cat => cat.toLowerCase().includes(query)))
      );
    }
    
    return filtered;
  }, [selectedCategory, verifiedNGOs, searchQuery]);

  return (
    <div className="min-h-screen pt-28 md:pt-40 pb-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6 font-black uppercase tracking-widest text-[10px] text-primary-500">
              <LayoutGrid className="w-3 h-3" />
              <span>NGO Directory</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-theme-primary mb-4 tracking-tighter font-serif leading-tight">
              Discover Nagpur's <br />
              <span className="text-gradient">Verified Support Hub.</span>
            </h1>
            <p className="text-lg text-theme-secondary max-w-xl leading-relaxed">
              Every organization listed here has been cross-referenced against official portals to ensure your support reaches its intended destination.
            </p>
          </div>

          {/* Search Bar */}
          <div className="w-full md:w-96 relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-theme-muted group-focus-within:text-primary-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search by name, cause or keyword..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-8 py-5 rounded-[2rem] glass-panel bg-theme-primary/5 focus:border-primary-500/30 text-theme-primary transition-all placeholder:text-theme-muted text-sm font-medium"
            />
          </div>
        </div>

        <div className="space-y-12">
          <div className="flex items-center justify-between border-b border-white/5 pb-8">
            <FilterBar
              categories={allCategories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
            <div className="hidden sm:flex items-center gap-3 px-5 py-2.5 rounded-2xl glass-panel text-[10px] font-black uppercase tracking-widest text-theme-muted">
              <Filter className="w-3 h-3" />
              Showing {filteredNGOs.length} Results
            </div>
          </div>

          <NGOGrid ngos={filteredNGOs} />

          {filteredNGOs.length === 0 && (
            <div className="py-32 text-center glass-panel rounded-[4rem] border-white/5">
              <div className="w-20 h-20 rounded-[2rem] bg-theme-primary/5 flex items-center justify-center mx-auto mb-8">
                <Search className="w-10 h-10 text-theme-muted" />
              </div>
              <h3 className="text-3xl font-black text-theme-primary mb-3 uppercase tracking-tight">No Results Found</h3>
              <p className="text-theme-muted text-sm mb-10 max-w-md mx-auto">We couldn't find any organizations matching your filters. Try search keywords or a different category.</p>
              <button 
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="text-primary-500 font-black text-xs uppercase tracking-[0.2em] hover:underline transition-all"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Directory;
