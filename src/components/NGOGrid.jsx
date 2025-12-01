import React from 'react';
import NGOCard from './NGOCard';
import { Search } from 'lucide-react';

const NGOGrid = ({ ngos }) => {
  if (ngos.length === 0) {
    return (
      <div className="w-full py-20 text-center glass-panel rounded-[3rem] border-primary-500/10">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-primary-500/10 mb-6 border border-primary-500/20">
          <Search className="w-10 h-10 text-primary-500" />
        </div>
        <h3 className="text-2xl font-black text-theme-primary mb-2 uppercase tracking-tight font-serif">No Organizations Found</h3>
        <p className="text-theme-secondary text-sm max-w-md mx-auto">We couldn't find any verified partners matching your current selection. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-20">
      {ngos.map((ngo) => (
        <NGOCard key={ngo.id} ngo={ngo} />
      ))}
    </div>
  );
};

export default NGOGrid;
