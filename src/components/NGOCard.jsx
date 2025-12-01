import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { calculateTrustScore } from '../utils/trustScore';

const NGOCard = ({ ngo }) => {
  const isVerified = ngo.verified;
  const { score } = calculateTrustScore(ngo);

  return (
    <Link
      to={`/ngo/${ngo.id}`}
      className="glass-card rounded-[2.5rem] overflow-hidden cursor-pointer group flex flex-col h-full relative"
    >
      <div className="relative h-64 w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110"
          style={{ backgroundImage: `url(${ngo.image || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800'})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-90" />

        {/* Badges */}
        <div className="absolute top-6 left-6 flex flex-wrap gap-2">
          {ngo.categories?.slice(0, 2).map((cat, idx) => (
            <span key={idx} className="px-3 py-1 rounded-xl text-[10px] uppercase tracking-wider font-black bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-sm">
              {cat}
            </span>
          ))}
          {isVerified && (
            <span className={`px-3 py-1 rounded-xl text-[10px] uppercase font-black backdrop-blur-md border flex items-center gap-1 shadow-sm ${
              score >= 80 ? 'bg-primary-500/20 border-primary-500/30 text-primary-400' :
              score >= 50 ? 'bg-accent-500/20 border-accent-500/30 text-accent-400' :
              'bg-red-500/20 border-red-500/30 text-red-400'
            }`}>
              <ShieldCheck className="w-3 h-3" />
              Trust: {score}%
            </span>
          )}
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow relative bg-bg-primary/40 backdrop-blur-sm">
        <h3 className="text-2xl font-black text-theme-primary mb-2 group-hover:text-primary-400 transition-colors font-serif">
          {ngo.name}
        </h3>
        <p className="text-sm text-theme-secondary mb-8 line-clamp-2 leading-relaxed font-medium">
          {ngo.description || "Dedicated to social welfare and community support in Nagpur."}
        </p>

        <div className="mt-auto space-y-6">
          <div className="flex items-start gap-2 text-[10px] items-center font-black uppercase tracking-widest text-theme-muted">
            <MapPin className="w-4 h-4 shrink-0 text-primary-500" />
            <span className="line-clamp-1">{ngo.address || 'Nagpur, Maharashtra'}</span>
          </div>

          <button className="w-full py-4 rounded-2xl glass-panel group-hover:border-primary-500/30 text-theme-primary text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3">
            Explore Profile
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default NGOCard;
