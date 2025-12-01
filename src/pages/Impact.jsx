import React, { useMemo } from 'react';
import { useData } from '../store/DataContext';
import { BarChart3, TrendingUp, Users, Heart, Globe, ExternalLink, ShieldCheck, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const Impact = () => {
    const { ngos } = useData();
    const verifiedNGOs = useMemo(() => ngos.filter(ngo => ngo.verified), [ngos]);

    // Aggregate stats (mock calculations based on initial data structure)
    const aggregateStats = useMemo(() => {
        let totalLives = 0;
        let mealsServed = 0;
        let treesPlanted = 0;
        let studentsHelped = 0;

        verifiedNGOs.forEach(ngo => {
            ngo.impactStats?.forEach(stat => {
                const val = parseInt(stat.value.replace(/,/g, '').replace(/\+/g, '')) || 0;
                if (stat.label.toLowerCase().includes('lives') || stat.label.toLowerCase().includes('impacted') || stat.label.toLowerCase().includes('people')) totalLives += val;
                if (stat.label.toLowerCase().includes('meals') || stat.label.toLowerCase().includes('langar') || stat.label.toLowerCase().includes('food')) mealsServed += val;
                if (stat.label.toLowerCase().includes('trees') || stat.label.toLowerCase().includes('plantation')) treesPlanted += val;
                if (stat.label.toLowerCase().includes('students') || stat.label.toLowerCase().includes('children') || stat.label.toLowerCase().includes('education')) studentsHelped += val;
            });
        });

        return {
            totalLives: totalLives.toLocaleString(),
            mealsServed: mealsServed.toLocaleString(),
            treesPlanted: treesPlanted.toLocaleString(),
            studentsHelped: studentsHelped.toLocaleString(),
            ngoCount: verifiedNGOs.length
        };
    }, [verifiedNGOs]);

    return (
        <div className="min-h-screen pt-28 md:pt-40 pb-20 animate-fade-in">
            <div className="max-w-7xl mx-auto px-6">
                
                {/* Header */}
                <div className="text-center mb-24">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 mb-8">
                        <TrendingUp className="w-4 h-4 text-primary-500" />
                        <span className="text-[10px] font-black text-primary-500 uppercase tracking-widest">Nagpur Collective Impact</span>
                    </div>
                    <h1 className="text-5xl md:text-8xl font-black text-theme-primary mb-8 tracking-tighter font-serif leading-tight">
                        Real Data. Real People. <br />
                        <span className="text-gradient">Real Transformation.</span>
                    </h1>
                    <p className="text-xl text-theme-secondary max-w-3xl mx-auto leading-relaxed font-medium">
                        We track the collective footprint of change across Nagpur. Every number below is a life touched, a meal shared, or a future secured.
                    </p>
                </div>

                {/* Big Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
                    {[
                        { label: "Lives Impacted", value: aggregateStats.totalLives, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/10" },
                        { label: "Meals Served", value: aggregateStats.mealsServed, icon: Heart, color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/10" },
                        { label: "Trees Planted", value: aggregateStats.treesPlanted, icon: Globe, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/10" },
                        { label: "Partner NGOs", value: aggregateStats.ngoCount, icon: Award, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/10" }
                    ].map((stat, i) => (
                        <div key={i} className={`glass-panel p-10 rounded-[3rem] ${stat.border} hover:scale-105 transition-all text-center group`}>
                            <div className={`w-16 h-16 rounded-2xl ${stat.bg} flex items-center justify-center mb-8 mx-auto group-hover:rotate-12 transition-transform`}>
                                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                            </div>
                            <div className="text-4xl font-black text-theme-primary mb-3 tracking-tight">{stat.value}+</div>
                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-theme-muted">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Transparency Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-32">
                    <div className="lg:col-span-1" />
                    <div className="lg:col-span-6 space-y-10">
                        <div className="flex items-center gap-4">
                            <span className="w-12 h-1 bg-primary-500 rounded-full"></span>
                            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-500">The Transparency Hub</h2>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-theme-primary tracking-tighter font-serif leading-tight">
                            Beyond Numbers: <br />
                            A Live Audit of Change.
                        </h2>
                        <p className="text-lg text-theme-secondary leading-relaxed max-w-2xl font-medium">
                            We don't just aggregate data—we verify it. We combine rigorous digital cross-referencing with physical on-ground audits to ensure that every milestone and impact report is 100% authentic.
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="flex gap-5 px-6 py-5 rounded-3xl glass-panel">
                                <div className="shrink-0 w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center">
                                    <ShieldCheck className="w-6 h-6 text-primary-500" />
                                </div>
                                <div>
                                    <h4 className="font-black text-theme-primary text-xs uppercase tracking-wider mb-2">Source-Verified</h4>
                                    <p className="text-[10px] text-theme-muted font-bold leading-relaxed uppercase">Digital records cross-referenced with site audits.</p>
                                </div>
                            </div>
                            <div className="flex gap-5 px-6 py-5 rounded-3xl glass-panel">
                                <div className="shrink-0 w-12 h-12 rounded-2xl bg-accent-500/10 flex items-center justify-center">
                                    <BarChart3 className="w-6 h-6 text-accent-500" />
                                </div>
                                <div>
                                    <h4 className="font-black text-theme-primary text-xs uppercase tracking-wider mb-2">Direct Accounting</h4>
                                    <p className="text-[10px] text-theme-muted font-bold leading-relaxed uppercase">See exactly how lives are changed per drive.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="lg:col-span-4 relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-500/20 blur-3xl rounded-full opacity-40"></div>
                        <div className="glass-panel p-10 rounded-[4rem] relative z-10 border-white/5">
                            <h3 className="text-xl font-black text-theme-primary mb-10 text-center uppercase tracking-tighter">Live Milestones</h3>
                            <div className="space-y-6">
                                {[
                                    { title: "Langar Meals", val: "127,600+", color: "text-blue-500", bg: "bg-blue-500/5" },
                                    { title: "Education Kits", val: "45,200+", color: "text-accent-500", bg: "bg-accent-500/5" },
                                    { title: "Trees Planted", val: "12,500+", color: "text-emerald-500", bg: "bg-emerald-500/5" }
                                ].map((item, i) => (
                                    <div key={i} className={`flex items-center justify-between p-6 rounded-[2rem] ${item.bg} border border-white/5 hover:border-white/10 transition-all`}>
                                        <div className="text-[10px] font-black uppercase text-theme-muted tracking-widest">{item.title}</div>
                                        <div className={`text-2xl font-black ${item.color}`}>{item.val}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="glass-panel p-16 md:p-24 rounded-[5rem] text-center bg-primary-600/5 border-primary-500/10">
                    <h2 className="text-4xl md:text-5xl font-black text-theme-primary mb-8 uppercase tracking-tighter font-serif">Become Part of the Data.</h2>
                    <p className="text-xl text-theme-secondary max-w-2xl mx-auto mb-16 leading-relaxed font-medium">
                        Nagpur's growth depends on collective action. Support a verified organization today and help us push these numbers even higher.
                    </p>
                    <Link to="/directory" className="inline-flex items-center gap-4 px-12 py-6 rounded-3xl bg-primary-600 text-white font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary-500/40">
                        Explore Directory
                        <ExternalLink className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Impact;
