import React, { useState } from 'react';
import { Heart, User, Phone, Package, MessageSquare, CheckCircle, ArrowRight } from 'lucide-react';
import { useData } from '../store/DataContext';

const DonationForm = ({ ngoName, upiId, onBack }) => {
  const { updateData } = useData();
  const [status, setStatus] = useState('idle'); // idle, submitting, success
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    type: 'clothes',
    description: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      // Simulate API call and save to local context
      setTimeout(() => {
        updateData('applications', 'add', {
          type: 'donation_report',
          ngoName,
          ...formData,
          status: 'pending',
          createdAt: new Date().toISOString()
        });
        setStatus('success');
      }, 800);
    } catch (error) {
      console.error('Error submitting donation:', error);
      alert('Something went wrong. Please try again.');
      setStatus('idle');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-6 text-center animate-fade-in">
        <div className="w-24 h-24 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-500/20 mb-6">
          <CheckCircle className="w-12 h-12" />
        </div>
        <h3 className="text-4xl font-black text-theme-primary uppercase tracking-tighter">Support Logged!</h3>
        <p className="text-theme-secondary text-lg max-w-sm mx-auto font-medium">
          Thank you! Your donation report for <span className="text-primary-500">{ngoName}</span> has been received. The team will reach out to coordinate logistics.
        </p>
        <button
          onClick={onBack}
          className="mt-10 py-5 px-12 rounded-2xl font-black text-white bg-primary-600 hover:bg-primary-500 shadow-2xl shadow-primary-500/30 transition-all transform hover:-translate-y-1 uppercase tracking-widest text-xs"
        >
          Return to Profile
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto space-y-10 animate-fade-in">
      <div className="text-center">
        <div className="inline-flex p-4 rounded-2xl bg-primary-500/10 text-primary-500 mb-8 border border-primary-500/20">
          <Heart className="w-10 h-10" />
        </div>
        <h3 className="text-4xl font-black text-theme-primary mb-3 uppercase tracking-tighter font-serif">Support {ngoName}</h3>
        <p className="text-theme-secondary font-medium italic">Report an in-kind donation (Clothes, Food, Education kits) to this partner.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* Name */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-black text-theme-muted tracking-widest flex items-center gap-2">
              <User className="w-3 h-3" /> Contributor Name
            </label>
            <input
              required
              type="text"
              placeholder="Your Name"
              className="w-full glass-panel rounded-2xl p-5 text-theme-primary focus:border-primary-500/50 transition-all font-bold text-sm"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-black text-theme-muted tracking-widest flex items-center gap-2">
              <Phone className="w-3 h-3" /> Phone Number
            </label>
            <input
              required
              type="tel"
              placeholder="+91"
              className="w-full glass-panel rounded-2xl p-5 text-theme-primary focus:border-primary-500/50 transition-all font-bold text-sm"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
            />
          </div>
        </div>

        {/* Donation Type */}
        <div className="space-y-3">
          <label className="text-[10px] uppercase font-black text-theme-muted tracking-widest flex items-center gap-2">
            <Package className="w-3 h-3" /> Nature of Contribution
          </label>
          <select
            className="w-full glass-panel rounded-2xl p-5 text-theme-primary focus:border-primary-500/50 transition-all font-bold text-sm appearance-none cursor-pointer"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          >
            <option value="clothes">Clothes & Apparel</option>
            <option value="food">Nutritious Food / Groceries</option>
            <option value="education">Educational Supplies</option>
            <option value="medical">Healthcare / Medical Kits</option>
            <option value="time">Volunteer Time (Human Resource)</option>
            <option value="other">Other Life Essentials</option>
          </select>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <label className="text-[10px] uppercase font-black text-theme-muted tracking-widest flex items-center gap-2">
            <MessageSquare className="w-3 h-3" /> Detailed List (Items/Quantity)
          </label>
          <textarea
            required
            placeholder="Describe what you want to share..."
            rows="4"
            className="w-full glass-panel rounded-[2rem] p-6 text-theme-primary focus:border-primary-500/50 transition-all font-bold text-sm leading-relaxed"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 pt-6">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 py-5 px-8 rounded-2xl glass-panel text-theme-muted hover:text-theme-primary font-black uppercase tracking-widest text-[10px] transition-all"
          >
            Cancel
          </button>
          <button
            disabled={status === 'submitting'}
            type="submit"
            className="flex-[2] py-5 px-10 rounded-2xl font-black text-white bg-primary-600 hover:bg-primary-500 shadow-2xl shadow-primary-500/30 transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
          >
            {status === 'submitting' ? 'Processing...' : 'Submit Support Request'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default DonationForm;
