import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    Globe, Mail, Phone, MapPin, Award, CheckCircle2,
    Users, ShieldCheck, Heart, Share2, ArrowLeft, Instagram,
    Linkedin, Youtube, Facebook, MessageSquare, Info,
    ExternalLink, HeartPulse, BarChart3, Smartphone, Milestone, BadgeCheck, Star, TrendingUp, AlertTriangle
} from 'lucide-react';
import { useData } from '../store/DataContext';
import { getCertConfig } from '../constants/certifications';
import { calculateTrustScore } from '../utils/trustScore';
import DonationForm from '../components/DonationForm';

const NGODetails = () => {
    const { id } = useParams();
    const { ngos } = useData();
    const [ngo, setNgo] = useState(null);
    const [showDonation, setShowDonation] = useState(false);
    
    const trustScore = useMemo(() => ngo ? calculateTrustScore(ngo) : null, [ngo]);

    useEffect(() => {
        const foundNgo = ngos.find(n => n.id.toString() === id.toString());
        setNgo(foundNgo);
        window.scrollTo(0, 0);
    }, [id, ngos]);

    if (!ngo) return (
        <div className="min-h-screen flex items-center justify-center text-theme-primary">
            <div className="animate-pulse flex flex-col items-center gap-6">
                <div className="w-16 h-16 rounded-full border-4 border-primary-500 border-t-transparent animate-spin shadow-2xl shadow-primary-500/20"></div>
                <p className="font-black tracking-[0.3em] uppercase text-[10px] text-theme-muted">Synchronizing Data...</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen pt-32 md:pt-44 pb-20 animate-fade-in">
            <div className="max-w-7xl mx-auto px-6">

                {/* Breadcrumb */}
                <Link to="/directory" className="inline-flex items-center gap-3 text-theme-muted hover:text-theme-primary transition-all mb-12 group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Partner Directory</span>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Main Content (Left) */}
                    <div className="lg:col-span-8 space-y-16">

                        {/* Hero Section */}
                        <section className="relative rounded-[4rem] overflow-hidden shadow-2xl group border border-white/5">
                            <div className="min-h-[600px] w-full relative flex flex-col justify-end">
                                <img src={ngo.image} alt={ngo.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/60 to-transparent" />

                                <div className="relative p-10 md:p-16">
                                    <div className="flex flex-wrap gap-3 mb-8">
                                        {ngo.categories?.map((cat, idx) => (
                                            <span key={idx} className="px-4 py-1.5 glass-panel rounded-full text-[10px] font-black uppercase tracking-widest text-white border border-white/20">
                                                {cat}
                                            </span>
                                        ))}
                                    </div>
                                    <h1 className="text-5xl md:text-7xl font-black text-theme-primary mb-4 tracking-tighter font-serif leading-tight">{ngo.name}</h1>
                                    <p className="text-xl text-primary-400 font-bold italic mb-10 max-w-2xl">{ngo.tagline || "Changing lives through collective action."}</p>
                                    
                                    <div className="flex flex-wrap items-center gap-10 border-t border-white/10 pt-10">
                                        {ngo.founder && (
                                            <div className="space-y-1">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted">Founder</p>
                                                <p className="text-sm font-black text-white">{ngo.founder}</p>
                                            </div>
                                        )}
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-theme-muted">Location</p>
                                            <p className="text-sm font-black text-white">{ngo.address || 'Nagpur, Maharashtra'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* About / Mission */}
                        <section className="glass-panel p-10 md:p-16 rounded-[3.5rem] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 blur-3xl -mr-20 -mt-20"></div>
                            <div className="flex items-center gap-4 mb-10">
                                <span className="w-12 h-1 bg-primary-500 rounded-full"></span>
                                <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-500">The Mission</h2>
                            </div>
                            <p className="text-2xl md:text-4xl text-theme-primary/90 font-light italic leading-[1.2] mb-12 font-serif">
                                "{ngo.description}"
                            </p>
                            <div className="prose prose-invert max-w-none">
                                <p className="text-theme-secondary text-[1.1rem] leading-relaxed font-medium">
                                    {ngo.longDescription || ngo.description}
                                </p>
                            </div>
                        </section>

                        {/* Active Programs */}
                        {ngo.programs && (
                            <section className="space-y-10">
                                <div className="flex items-center gap-4">
                                    <span className="w-12 h-1 bg-accent-500 rounded-full"></span>
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent-500">Impact Deep-Dive</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {ngo.programs.map((prog, idx) => (
                                        <div key={idx} className="glass-panel p-10 rounded-[3rem] hover:bg-theme-primary/5 transition-all group flex flex-col justify-between">
                                            <div>
                                                <h3 className="text-2xl font-black text-theme-primary mb-4 group-hover:text-primary-500 transition-colors uppercase tracking-tight">{prog.title}</h3>
                                                <p className="text-theme-secondary text-sm leading-relaxed mb-8 font-medium">{prog.description}</p>
                                            </div>
                                            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-primary-500/10 rounded-2xl w-fit">
                                                <BarChart3 className="w-4 h-4 text-primary-500" />
                                                <span className="text-[10px] font-black text-primary-500 uppercase tracking-widest">{prog.impact}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Impact Stats */}
                        <section className="glass-panel p-10 md:p-16 rounded-[3.5rem] bg-primary-500/5 border-primary-500/10">
                            <div className="flex items-center gap-4 mb-12 text-center justify-center">
                                <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-theme-primary">Verified Impact Metrics</h2>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                                {ngo.impactStats?.map((stat, idx) => (
                                    <div key={idx} className="text-center group">
                                        <div className="text-3xl md:text-4xl font-black text-theme-primary mb-2 tracking-tighter group-hover:scale-110 transition-transform">{stat.value}</div>
                                        <div className="text-[9px] font-black uppercase tracking-widest text-theme-muted max-w-[100px] mx-auto opacity-70 group-hover:opacity-100">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-4 space-y-10">
                        {/* Sticky Action Card */}
                        <div className="glass-panel p-10 rounded-[3rem] sticky top-36 space-y-10 border-white/5 shadow-2xl shadow-black/50 overflow-visible z-10">
                            {/* Action Buttons */}
                            <div className="space-y-4">
                                <button
                                    onClick={() => setShowDonation(true)}
                                    className="w-full py-6 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-700 font-black text-white text-[10px] uppercase tracking-[0.4em] shadow-2xl shadow-primary-600/30 hover:shadow-primary-600/50 transition-all transform hover:-translate-y-1 active:scale-95"
                                >
                                    DIRECT SUPPORT
                                </button>
                                {ngo.website && (
                                    <a
                                        href={ngo.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full py-6 rounded-2xl glass-panel font-black text-theme-primary text-[10px] uppercase tracking-[0.4em] flex items-center justify-center gap-3 hover:bg-white/5 transition-all"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        OFFICIAL SITE
                                    </a>
                                )}
                            </div>

                            {/* Trust Score */}
                            {trustScore && (
                                <div className="space-y-6 group relative">
                                    <div className="p-6 rounded-3xl bg-theme-primary/5 border border-white/5 transition-all hover:bg-theme-primary/10">
                                        <div className="flex items-center justify-between mb-6">
                                            <h4 className="text-[10px] uppercase tracking-[0.3em] font-black text-theme-muted">Confidence</h4>
                                            <div className="px-3 py-1.5 rounded-xl border border-primary-500/20 bg-primary-500/10 text-primary-500 text-[10px] font-black">
                                                {trustScore.score}%
                                            </div>
                                        </div>
                                        <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden mb-3">
                                            <div 
                                                className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full transition-all duration-1000"
                                                style={{ width: `${trustScore.score}%` }}
                                            />
                                        </div>
                                        <p className="text-xs font-black uppercase tracking-widest text-theme-secondary text-center">{trustScore.level}</p>
                                    </div>

                                    {/* Tooltip on Hover */}
                                    <div className="absolute top-0 right-full mr-6 w-[400px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 hidden md:block pointer-events-none">
                                        <div className="glass-panel p-8 rounded-[2.5rem] shadow-2xl border-white/10 bg-[#09090b]">
                                            <h5 className="text-[10px] font-black text-theme-muted uppercase tracking-[0.3em] mb-6 border-b border-white/5 pb-4">Verification Audit</h5>
                                            <div className="grid grid-cols-1 gap-2">
                                                {trustScore.breakdown.filter(item => item.points > 0).map((item, idx) => (
                                                    <div key={idx} className="flex items-center justify-between text-[10px] font-bold py-1">
                                                        <span className="text-theme-secondary uppercase tracking-tight">• {item.label}</span>
                                                        <span className="text-primary-500">+{item.points}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Contact Details */}
                            <div className="space-y-6 pt-6 border-t border-white/5">
                                <div className="flex items-center gap-4 group/item">
                                    <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-primary-500 group-hover/item:scale-110 transition-transform">
                                        <Phone className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <p className="text-[8px] font-black text-theme-muted uppercase tracking-widest mb-1">Direct Line</p>
                                        <p className="text-sm font-black text-theme-primary truncate">{ngo.contact || 'Unavailable'}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-accent-500 group-hover/item:scale-110 transition-transform">
                                        <MapPin className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <p className="text-[8px] font-black text-theme-muted uppercase tracking-widest mb-1">HQ Address</p>
                                        <p className="text-sm font-black text-theme-primary truncate">{ngo.address || 'Nagpur, MH'}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Icons */}
                            <div className="flex items-center justify-center gap-6 pt-6 animate-fade-in animation-delay-500">
                                {[
                                    { icon: Instagram, link: ngo.socialLinks?.instagram, color: "hover:text-pink-500" },
                                    { icon: Facebook, link: ngo.socialLinks?.facebook, color: "hover:text-blue-500" },
                                    { icon: Youtube, link: ngo.socialLinks?.youtube, color: "hover:text-red-500" },
                                    { icon: Mail, link: `mailto:${ngo.email || ngo.socialLinks?.email}`, color: "hover:text-primary-500" }
                                ].map((social, i) => (
                                    social.link && (
                                        <a key={i} href={social.link} target="_blank" rel="noopener noreferrer" className={`text-theme-muted transition-all duration-300 hover:scale-125 ${social.color}`}>
                                            <social.icon className="w-5 h-5" />
                                        </a>
                                    )
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            {/* Donation Overlay */}
            {showDonation && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12 animate-fade-in">
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setShowDonation(false)} />
                    <div className="relative w-full max-w-2xl glass-panel p-10 md:p-16 rounded-[4rem] border-white/10 shadow-3xl max-h-[90vh] overflow-y-auto">
                        <DonationForm 
                            ngoName={ngo.name} 
                            upiId={ngo.financials?.upiId}
                            onBack={() => setShowDonation(false)} 
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default NGODetails;
