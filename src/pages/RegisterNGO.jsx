import React, { useState } from 'react';
import { 
    Building2, User, Phone, Mail, Globe, MapPin, FileText, 
    Award, Shield, BadgeCheck, Plus, Trash2, ArrowRight, 
    ArrowLeft, CheckCircle, Heart, Upload, Instagram, Youtube,
    Facebook, Star, ChevronDown, Milestone, HeartPulse, Smartphone, Linkedin, Info
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../store/DataContext';
import FileUpload from '../components/common/FileUpload';

// ─── Steps Definition ────────────────────────────────────────────────────────
const STEPS = [
    { id: 1,  label: 'Branding',       icon: Building2 },
    { id: 2,  label: 'Contact',        icon: Phone },
    { id: 3,  label: 'Legal',          icon: Shield },
    { id: 4,  label: 'Financials',     icon: FileText },
    { id: 5,  label: 'Geo Reach',      icon: MapPin },
    { id: 6,  label: 'Leadership',     icon: User },
    { id: 7,  label: 'Programs',       icon: Star },
    { id: 8,  label: 'Impact',         icon: Heart },
    { id: 9,  label: 'Certificates',   icon: Award },
    { id: 10, label: 'Review',         icon: CheckCircle },
];

const NAGPUR_AREAS = [
    'South Nagpur', 'North Nagpur', 'East Nagpur', 'West Nagpur', 'Central Nagpur',
    'Dharampeth', 'Sitabuldi', 'Wadi', 'Sonegaon', 'Manewada', 'Trimurti Nagar',
    'Nandanvan', 'Mihan', 'Kamptee Road', 'Wardha Road', 'Other'
];

const NGO_CATEGORIES = [
    'Education', 'Healthcare', 'Environment', 'Women Empowerment',
    'Child Welfare', 'Animal Welfare', 'Disability', 'Elderly Care',
    'Rural Development', 'Poverty Alleviation', 'Disaster Relief',
    'Legal Aid', 'Art & Culture', 'Sports', 'Mental Health', 'Sanitation', 'Other'
];

const CERTIFICATIONS_LIST = ['80G', '12A', 'NITI Aayog', 'NGO Darpan', 'FCRA', 'ISO certified', 'Section 8 Registered', 'CSR-1'];

// ─── Reusable Field Components ─────────────────────────────────────────────
const FieldLabel = ({ icon: Icon, children, required }) => (
    <label className="text-[10px] uppercase font-black text-theme-muted tracking-widest flex items-center gap-2 mb-3">
        {Icon && <Icon className="w-3 h-3 text-primary-500/50" />} {children}
        {required && <span className="text-primary-500 ml-0.5">*</span>}
    </label>
);

const InputField = ({ label, icon, required, ...props }) => (
    <div className="space-y-1">
        <FieldLabel icon={icon} required={required}>{label}</FieldLabel>
        <input
            {...props}
            required={required}
            className="w-full glass-panel rounded-2xl p-5 text-theme-primary focus:border-primary-500/50 transition-all font-bold text-sm"
        />
    </div>
);

const TextareaField = ({ label, icon, required, rows = 4, ...props }) => (
    <div className="space-y-1">
        <FieldLabel icon={icon} required={required}>{label}</FieldLabel>
        <textarea
            {...props}
            required={required}
            rows={rows}
            className="w-full glass-panel rounded-[2rem] p-6 text-theme-primary focus:border-primary-500/50 transition-all font-bold text-sm leading-relaxed resize-none"
        />
    </div>
);

// ─── Section Header ─────────────────────────────────────────────────────────
const SectionHeader = ({ icon: Icon, title, subtitle }) => (
    <div className="flex items-start gap-5 pb-8 border-b border-white/5">
        <div className="p-4 rounded-3xl bg-primary-600/10 border border-primary-500/20 text-primary-500 shrink-0">
            <Icon className="w-8 h-8" />
        </div>
        <div>
            <h2 className="text-3xl font-black font-serif tracking-tight">{title}</h2>
            <p className="text-theme-muted text-sm mt-1.5 font-medium">{subtitle}</p>
        </div>
    </div>
);

// ─── Main Component ──────────────────────────────────────────────────────────
const RegisterNGO = () => {
    const { updateData } = useData();
    const [step, setStep] = useState(1);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const [form, setForm] = useState({
        // Step 1 – Branding
        name: '',
        tagline: '',
        description: '',
        longDescription: '',
        categories: [],
        logoUrl: '',
        imageUrl: '',
        // Step 2 – Contact
        chairperson: '',
        founder: '',
        foundedYear: '',
        contact: '',
        email: '',
        address: '',
        website: '',
        // Step 3 – Legal
        legalDetails: { 
            registrationNo: '', 
            csr1: '', 
            section80G: '', 
            section12A: '',
            panNo: '',
            tanNo: '',
            certificateUrl: ''
        },
        // Step 4 – Financials & Transparency
        financials: {
            upiId: '',
            bankName: '',
            auditStatus: 'Not Audited',
            transparencyLevel: 'Basic',
            reportsLink: ''
        },
        geoReach: [],
        // Step 6 – Leadership
        boardOfDirectors: [{ name: '', role: '', profileUrl: '', linkedin: '' }],
        teamAndLeadership: [{ name: '', role: '', profileUrl: '', linkedin: '' }],
        // Step 7 – Programs
        programs: [{ title: '', description: '', impact: '', location: '' }],
        drives: [{ title: '', description: '', location: '' }],
        volunteerOps: false,
        // Step 8 – Impact Stats
        impactStats: [{ label: '', value: '', icon: 'Heart' }],
        milestones: [{ year: '', title: '', description: '' }],
        // Step 9 – Certifications & Assets
        certifications: [],
        socialLinks: { instagram: '', facebook: '', youtube: '', email: '', linkedin: '' },
        appLinks: { android: '', ios: '' },
        awards: [''],
        testimonials: [{ name: '', quote: '', role: '' }]
    });

    const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
    const setNested = (key, subKey, value) => setForm(prev => ({ ...prev, [key]: { ...prev[key], [subKey]: value } }));

    // Toggle arrays (categories, geoReach, certifications)
    const toggleArrayItem = (key, item) => {
        set(key, form[key].includes(item)
            ? form[key].filter(i => i !== item)
            : [...form[key], item]
        );
    };

    // Arrays Management
    const addListItem = (key, template) => set(key, [...form[key], template]);
    const removeListItem = (key, i) => set(key, form[key].filter((_, idx) => idx !== i));
    const updateListItem = (key, i, subKey, val) => {
        const updated = [...form[key]];
        updated[i] = { ...updated[i], [subKey]: val };
        set(key, updated);
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        try {
            // Simulate saving to local context
            const slugId = form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString(36);
            updateData('ngos', 'add', {
                ...form,
                id: slugId,
                verified: false,
                submittedAt: new Date().toISOString(),
                createdAt: new Date().toISOString(),
                image: form.imageUrl || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
                logo: form.logoUrl || '',
                views: 0,
                donationsCount: 0
            });
            setSubmitted(true);
        } catch (err) {
            console.error('Submission error:', err);
            alert('Something went wrong. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    // ─── Success Screen ───────────────────────────────────────────────────
    if (submitted) {
        return (
            <div className="min-h-screen bg-bg-primary pt-32 pb-20 flex items-center justify-center px-6">
                <div className="glass-panel p-16 rounded-[4rem] max-w-xl w-full text-center space-y-8 animate-fade-in relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 pointer-events-none" />
                    <div className="w-28 h-28 mx-auto rounded-[2.5rem] bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                        <CheckCircle className="w-16 h-16 text-emerald-500" />
                    </div>
                    <div>
                        <h2 className="text-4xl font-black font-serif uppercase tracking-tight">Application Logged!</h2>
                        <p className="text-theme-secondary mt-4 leading-relaxed font-medium">
                            Thank you, <strong className="text-theme-primary">{form.name}</strong>! Your application is now in the queue for TeamCKB verification. Our PR team cross-references all legal artifacts within <span className="text-primary-500">2-5 business days</span>.
                        </p>
                    </div>
                    <div className="p-6 bg-primary-500/10 border border-primary-500/20 rounded-[2rem] text-primary-500 text-sm font-black uppercase tracking-widest">
                        Status: Pending Verification
                    </div>
                    <Link to="/directory" className="block w-full py-5 rounded-2xl font-black text-white bg-primary-600 hover:bg-primary-500 shadow-2xl shadow-primary-500/40 transition-all transform hover:-translate-y-1 uppercase tracking-widest text-xs">
                        Explore Directory
                    </Link>
                </div>
            </div>
        );
    }

    // ─── Step Renderer ────────────────────────────────────────────────────
    const renderStep = () => {
        switch (step) {
            case 1: return (
                <div className="space-y-10 animate-fade-in">
                    <SectionHeader icon={Building2} title="Branding & Identity" subtitle="How your organization appears to the public." />
                    <InputField label="Official Organization Name" icon={Building2} required
                        placeholder="e.g. Nagpur Social Welfare Association"
                        value={form.name}
                        onChange={e => set('name', e.target.value)}
                    />
                    <InputField label="Mission Tagline" icon={Star}
                        placeholder="e.g. Building sustainable futures through education"
                        value={form.tagline}
                        onChange={e => set('tagline', e.target.value)}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FileUpload 
                            label="NGO Brand Logo" icon={Upload} required
                            onUploadComplete={(url) => set('logoUrl', url)}
                        />
                        <FileUpload 
                            label="Profile Cover Image" icon={Upload} required
                            onUploadComplete={(url) => set('imageUrl', url)}
                        />
                    </div>
                    <TextareaField label="Quick Pitch" icon={FileText} required rows={2}
                        placeholder="A short punchy description (140 characters max)."
                        value={form.description}
                        onChange={e => set('description', e.target.value)}
                    />
                    <TextareaField label="Our Story & Vision" icon={FileText} rows={4}
                        placeholder="Detailed mission statement and organizational history."
                        value={form.longDescription}
                        onChange={e => set('longDescription', e.target.value)}
                    />
                    <div className="space-y-4">
                        <FieldLabel icon={Award} required>Focus Domains</FieldLabel>
                        <div className="flex flex-wrap gap-2.5">
                            {NGO_CATEGORIES.map(cat => (
                                <button key={cat} type="button"
                                    onClick={() => toggleArrayItem('categories', cat)}
                                    className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${
                                        form.categories.includes(cat)
                                            ? 'bg-primary-600 text-white border-primary-600 shadow-xl shadow-primary-600/20'
                                            : 'glass-panel text-theme-muted hover:border-primary-500/50'
                                    }`}
                                >{cat}</button>
                            ))}
                        </div>
                    </div>
                </div>
            );

            case 2: return (
                <div className="space-y-10 animate-fade-in">
                    <SectionHeader icon={Phone} title="Contact & Hub" subtitle="Required for on-ground verification visits." />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <InputField label="Lead Chairperson" icon={User} required
                            placeholder="Full Name"
                            value={form.chairperson}
                            onChange={e => set('chairperson', e.target.value)}
                        />
                        <InputField label="Founder Name" icon={User}
                            placeholder="Full Name"
                            value={form.founder}
                            onChange={e => set('founder', e.target.value)}
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <InputField label="Founded Year" icon={Star} required
                            type="number" placeholder="YYYY"
                            value={form.foundedYear}
                            onChange={e => set('foundedYear', e.target.value)}
                        />
                        <InputField label="Verified Contact" icon={Phone} required
                            type="tel" placeholder="+91"
                            value={form.contact}
                            onChange={e => set('contact', e.target.value)}
                        />
                        <InputField label="Official Email" icon={Mail} required
                            type="email" placeholder="contact@ngo.org"
                            value={form.email}
                            onChange={e => set('email', e.target.value)}
                        />
                    </div>
                    <TextareaField label="HQ Street Address" icon={MapPin} required rows={2}
                        placeholder="Full registered office address in Nagpur."
                        value={form.address}
                        onChange={e => set('address', e.target.value)}
                    />
                    <InputField label="Web Portal Domain" icon={Globe}
                        type="url" placeholder="https://"
                        value={form.website}
                        onChange={e => set('website', e.target.value)}
                    />
                </div>
            );

            case 3: return (
                <div className="space-y-10 animate-fade-in">
                    <SectionHeader icon={Shield} title="Legal Infrastructure" subtitle="These details are cross-referenced with NGO Darpan." />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <InputField label="Registration No." icon={FileText} required
                            placeholder="e.g. MH-NG-..."
                            value={form.legalDetails.registrationNo}
                            onChange={e => setNested('legalDetails', 'registrationNo', e.target.value)}
                        />
                        <InputField label="CSR-1 Registration" icon={Shield}
                            placeholder="CSR-1 ID"
                            value={form.legalDetails.csr1}
                            onChange={e => setNested('legalDetails', 'csr1', e.target.value)}
                        />
                        <InputField label="80G Certification" icon={Award}
                            placeholder="80G Certificate No."
                            value={form.legalDetails.section80G}
                            onChange={e => setNested('legalDetails', 'section80G', e.target.value)}
                        />
                        <InputField label="12A Registration" icon={Award}
                            placeholder="12A Certificate No."
                            value={form.legalDetails.section12A}
                            onChange={e => setNested('legalDetails', 'section12A', e.target.value)}
                        />
                    </div>
                    <FileUpload 
                        label="Attach Registration Artifact (PDF preferred)" icon={Upload}
                        accept="application/pdf,image/*"
                        onUploadComplete={(url) => setNested('legalDetails', 'certificateUrl', url)}
                    />
                </div>
            );

            case 4: return (
                <div className="space-y-10 animate-fade-in">
                    <SectionHeader icon={FileText} title="Financial Compliance" subtitle="Ensure your donation routes are authentic." />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <InputField label="Org UPI ID" icon={Heart} required
                            placeholder="org@upi"
                            value={form.financials.upiId}
                            onChange={e => setNested('financials', 'upiId', e.target.value)}
                        />
                        <div>
                            <FieldLabel icon={BadgeCheck}>Annual Audit Status</FieldLabel>
                            <select 
                                value={form.financials.auditStatus}
                                onChange={e => setNested('financials', 'auditStatus', e.target.value)}
                                className="w-full glass-panel rounded-2xl p-5 text-theme-primary transition-all font-bold text-sm appearance-none cursor-pointer"
                            >
                                <option>Audited (Internal)</option>
                                <option>Audited (External CA)</option>
                                <option>Regular Non-Profit Audit</option>
                                <option>Not Yet Audited</option>
                            </select>
                        </div>
                    </div>
                    <InputField label="Public Transparency Link" icon={Globe}
                        placeholder="Link to annual reports or audits"
                        value={form.financials.reportsLink}
                        onChange={e => setNested('financials', 'reportsLink', e.target.value)}
                    />
                </div>
            );

            case 5: return (
                <div className="space-y-10 animate-fade-in">
                    <SectionHeader icon={MapPin} title="Operational Reach" subtitle="Select the primary regions of Nagpur you serve." />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {NAGPUR_AREAS.map(area => (
                            <button key={area} type="button"
                                onClick={() => toggleArrayItem('geoReach', area)}
                                className={`p-5 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                                    form.geoReach.includes(area)
                                        ? 'bg-primary-600 text-white border-primary-600 shadow-xl shadow-primary-600/20'
                                        : 'glass-panel text-theme-muted hover:border-primary-500/50'
                                }`}
                            >{area}</button>
                        ))}
                    </div>
                </div>
            );

            case 6: return (
                <div className="space-y-12 animate-fade-in">
                    <SectionHeader icon={User} title="Board & Leadership" subtitle="Transparency starts with knowing who leads the movement." />
                    <div className="space-y-6">
                        {form.boardOfDirectors.map((l, i) => (
                            <div key={i} className="glass-panel p-10 rounded-[2.5rem] relative space-y-6 animate-fade-in">
                                <button type="button" onClick={() => removeListItem('boardOfDirectors', i)} className="absolute top-6 right-6 text-red-500/50 hover:text-red-500 transition-colors"><Trash2 className="w-5 h-5" /></button>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputField label="Member Name" icon={User} value={l.name} onChange={e => updateListItem('boardOfDirectors', i, 'name', e.target.value)} />
                                    <InputField label="Official Role" icon={Award} value={l.role} onChange={e => updateListItem('boardOfDirectors', i, 'role', e.target.value)} />
                                    <InputField label="LinkedIn URL" icon={Linkedin} value={l.linkedin} onChange={e => updateListItem('boardOfDirectors', i, 'linkedin', e.target.value)} />
                                    <InputField label="Portfolio/Bio" icon={Globe} value={l.profileUrl} onChange={e => updateListItem('boardOfDirectors', i, 'profileUrl', e.target.value)} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <button type="button" onClick={() => addListItem('boardOfDirectors', { name: '', role: '', profileUrl: '', linkedin: '' })} className="w-full py-6 rounded-[2rem] border-2 border-dashed border-white/10 text-theme-muted hover:text-primary-500 hover:border-primary-500/50 transition-all font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3">
                        <Plus className="w-4 h-4" /> Add Board Member
                    </button>
                </div>
            );

            case 7: return (
                <div className="space-y-10 animate-fade-in">
                    <SectionHeader icon={Star} title="Core Programs" subtitle="Highlight projects that define your organization's impact." />
                    <div className="space-y-8">
                        {form.programs.map((p, i) => (
                            <div key={i} className="glass-panel p-10 rounded-[3rem] relative space-y-8 animate-fade-in">
                                <button type="button" onClick={() => removeListItem('programs', i)} className="absolute top-6 right-6 text-red-500/50 hover:text-red-500 transition-colors"><Trash2 className="w-5 h-5" /></button>
                                <InputField label="Program Name" icon={Star} value={p.title} onChange={e => updateListItem('programs', i, 'title', e.target.value)} />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputField label="Measured Reach" icon={Heart} placeholder="e.g. 1000+ meals" value={p.impact} onChange={e => updateListItem('programs', i, 'impact', e.target.value)} />
                                    <InputField label="Main Location" icon={MapPin} value={p.location} onChange={e => updateListItem('programs', i, 'location', e.target.value)} />
                                </div>
                                <TextareaField label="Project Synthesis" icon={FileText} rows={2} value={p.description} onChange={e => updateListItem('programs', i, 'description', e.target.value)} />
                            </div>
                        ))}
                    </div>
                    <button type="button" onClick={() => addListItem('programs', { title: '', description: '', impact: '', location: '' })} className="w-full py-6 rounded-[2rem] border-2 border-dashed border-white/10 text-theme-muted hover:text-primary-500 hover:border-primary-500/50 transition-all font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3">
                        <Plus className="w-4 h-4" /> Add New Program
                    </button>
                </div>
            );

            case 8: return (
                <div className="space-y-10 animate-fade-in">
                    <SectionHeader icon={Heart} title="Impact Scorecards" subtitle="Numeric proof of on-ground transformation." />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {form.impactStats.map((s, i) => (
                            <div key={i} className="glass-panel p-8 rounded-[2.5rem] relative flex flex-col gap-6 animate-fade-in">
                                <button type="button" onClick={() => removeListItem('impactStats', i)} className="absolute top-4 right-4 text-red-500/30 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                                <InputField label="Stat Value" placeholder="e.g. 5,000+" value={s.value} onChange={e => updateListItem('impactStats', i, 'value', e.target.value)} />
                                <InputField label="Metric Descr" placeholder="e.g. Trees Planted" value={s.label} onChange={e => updateListItem('impactStats', i, 'label', e.target.value)} />
                            </div>
                        ))}
                    </div>
                    <button type="button" onClick={() => addListItem('impactStats', { label: '', value: '', icon: 'Heart' })} className="w-full py-6 rounded-[2rem] border-2 border-dashed border-white/10 text-theme-muted hover:text-primary-500 hover:border-primary-500/50 transition-all font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3">
                        <Plus className="w-4 h-4" /> Add Impact Statistic
                    </button>
                </div>
            );

            case 9: return (
                <div className="space-y-10 animate-fade-in">
                    <SectionHeader icon={Award} title="Digital Ecosystem" subtitle="Link your social handles and mobile platforms." />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {CERTIFICATIONS_LIST.map(cert => (
                            <button key={cert} type="button"
                                onClick={() => toggleArrayItem('certifications', cert)}
                                className={`p-4 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                                    form.certifications.includes(cert)
                                        ? 'bg-primary-600 text-white border-primary-600 shadow-xl'
                                        : 'glass-panel text-theme-muted hover:border-primary-500/50'
                                }`}
                            >{cert}</button>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                        <InputField label="Instagram Profile" icon={Instagram} placeholder="URL" value={form.socialLinks.instagram} onChange={e => setNested('socialLinks', 'instagram', e.target.value)} />
                        <InputField label="Facebook Page" icon={Facebook} placeholder="URL" value={form.socialLinks.facebook} onChange={e => setNested('socialLinks', 'facebook', e.target.value)} />
                        <InputField label="YouTube Channel" icon={Youtube} placeholder="URL" value={form.socialLinks.youtube} onChange={e => setNested('socialLinks', 'youtube', e.target.value)} />
                        <InputField label="LinkedIn Org Page" icon={Linkedin} placeholder="URL" value={form.socialLinks.linkedin} onChange={e => setNested('socialLinks', 'linkedin', e.target.value)} />
                    </div>
                </div>
            );

            case 10: return (
                <div className="space-y-10 animate-fade-in">
                    <SectionHeader icon={CheckCircle} title="Final Validation" subtitle="Review your data carefully. Inaccurate links lower trust scores." />
                    <div className="glass-panel rounded-[3rem] p-12 bg-primary-900/10 border-primary-500/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/10 blur-[100px] pointer-events-none"></div>
                        <div className="flex items-center gap-8 mb-12">
                            <div className="w-24 h-24 rounded-[2rem] bg-white flex items-center justify-center shadow-2xl overflow-hidden border border-white/20">
                                {form.logoUrl ? <img src={form.logoUrl} className="w-full h-full object-contain p-2" /> : <Building2 className="w-10 h-10 text-primary-500" />}
                            </div>
                            <div>
                                <h3 className="text-4xl font-black font-serif tracking-tight">{form.name || 'New Organization'}</h3>
                                <p className="text-primary-500 font-bold text-xs uppercase tracking-[0.3em] mt-2">Verified Partnership Request</p>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-6">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase text-theme-muted tracking-widest block">Executive Head</label> 
                                    <div className="font-bold text-theme-primary">{form.chairperson || '—'}</div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase text-theme-muted tracking-widest block">Reg Artifacts</label> 
                                    <div className="font-bold text-theme-primary">{form.legalDetails.registrationNo || '—'}</div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase text-theme-muted tracking-widest block">Impact Stats</label> 
                                    <div className="font-bold text-theme-primary">{form.impactStats.length} Metrics Defined</div>
                                </div>
                            </div>
                            <div className="space-y-6">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase text-theme-muted tracking-widest block">Contact Matrix</label> 
                                    <div className="font-bold text-theme-primary">{form.email || '—'}</div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase text-theme-muted tracking-widest block">Reach</label> 
                                    <div className="font-bold text-theme-primary">{form.geoReach.length} Areas Selected</div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase text-theme-muted tracking-widest block">Programs</label> 
                                    <div className="font-bold text-primary-500">{form.programs.length} Active Intakes</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 rounded-[2.5rem] bg-amber-500/5 border border-amber-500/10 flex gap-6 items-start">
                        <Shield className="w-8 h-8 text-amber-500 shrink-0 mt-1" />
                        <p className="text-xs text-amber-600/80 font-bold uppercase leading-relaxed tracking-wider">
                            Legal Affirmation: By proceeding, you declare all listed data is authentic and cross-referenced with your official CSR-1 and 80G filings.
                        </p>
                    </div>
                </div>
            );

            default: return null;
        }
    };

    const isCurrentStepValid = () => {
        if (step === 1) return form.name.trim() && form.logoUrl && form.imageUrl;
        if (step === 2) return form.chairperson.trim() && form.contact.trim() && form.email.trim() && form.foundedYear;
        if (step === 3) return form.legalDetails.registrationNo.trim();
        if (step === 4) return form.financials.upiId.trim();
        if (step === 5) return form.geoReach.length > 0;
        return true;
    };

    return (
        <div className="min-h-screen pt-32 md:pt-40 pb-20 animate-fade-in px-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex p-4 rounded-3xl bg-primary-600/10 border border-primary-500/20 text-primary-500 mb-6 font-black animate-bounce animation-duration-2000">
                        <Building2 className="w-10 h-10" />
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black font-serif tracking-tighter mb-4 leading-tight">Apply for <span className="text-gradient">Verification.</span></h1>
                    <p className="text-theme-secondary max-w-xl mx-auto font-medium">
                        Join Nagpur's elite network of verified social organizations. Your data undergoes rigorous cross-referencing to ensure maximum public trust.
                    </p>
                </div>

                {/* Progress Tracker */}
                <div className="flex items-center justify-between mb-16 overflow-x-auto pb-4 scrollbar-hide px-2">
                    {STEPS.map((s, idx) => {
                        const Icon = s.icon;
                        const isDone = step > s.id;
                        const isActive = step === s.id;
                        return (
                            <React.Fragment key={s.id}>
                                <div className="flex flex-col items-center gap-3 shrink-0">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 ${
                                        isDone ? 'bg-emerald-500 border-emerald-500 text-white' :
                                        isActive ? 'bg-primary-600 border-primary-600 text-white shadow-2xl shadow-primary-600/40 scale-110' :
                                        'glass-panel border-white/5 text-theme-muted'
                                    }`}>
                                        {isDone ? <CheckCircle className="w-6 h-6" /> : <Icon className="w-5 h-5" />}
                                    </div>
                                    <span className={`text-[8px] font-black uppercase tracking-[0.2em] hidden md:block ${isActive ? 'text-primary-500' : isDone ? 'text-emerald-500' : 'text-theme-muted'}`}>
                                        {s.label}
                                    </span>
                                </div>
                                {idx < STEPS.length - 1 && (
                                    <div className={`flex-1 h-0.5 mx-4 rounded-full transition-all duration-1000 ${step > s.id ? 'bg-emerald-500' : 'bg-white/5'}`} />
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>

                <div className="glass-panel p-10 md:p-16 rounded-[4rem] border-white/5 shadow-2xl relative mb-12">
                    {renderStep()}

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-16 pt-10 border-t border-white/5">
                        <button
                            type="button"
                            disabled={step === 1 || submitting}
                            onClick={() => setStep(step - 1)}
                            className="flex items-center gap-3 px-8 py-5 rounded-2xl glass-panel text-theme-muted hover:text-theme-primary font-black uppercase tracking-widest text-[10px] transition-all disabled:opacity-30"
                        >
                            <ArrowLeft className="w-4 h-4" /> Previous
                        </button>
                        
                        {step < 10 ? (
                            <button
                                type="button"
                                disabled={!isCurrentStepValid()}
                                onClick={() => setStep(step + 1)}
                                className="flex items-center gap-3 px-10 py-5 rounded-2xl bg-primary-600 text-white font-black uppercase tracking-widest text-[10px] hover:bg-primary-500 shadow-2xl shadow-primary-600/30 transition-all disabled:opacity-30 disabled:grayscale transform active:scale-95"
                            >
                                Next Chapter <ArrowRight className="w-4 h-4" />
                            </button>
                        ) : (
                            <button
                                type="button"
                                disabled={submitting}
                                onClick={handleSubmit}
                                className="flex items-center gap-3 px-12 py-5 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-700 text-white font-black uppercase tracking-widest text-[10px] hover:scale-105 active:scale-95 transition-all shadow-[0_20px_40px_rgba(14,165,233,0.3)]"
                            >
                                {submitting ? 'Authenticating...' : 'Confirm Submission'}
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Footnote */}
                <div className="text-center text-theme-muted text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
                    Application ID: {Date.now().toString(36).toUpperCase()} • Secured by TeamCKB Audit Protocol
                </div>
            </div>
        </div>
    );
};

export default RegisterNGO;
