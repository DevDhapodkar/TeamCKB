import React, { useState } from 'react';
import { useData } from '../store/DataContext';
import { UserPlus, Briefcase, CheckCircle, Send, HelpCircle } from 'lucide-react';

const Apply = () => {
  const { updateData } = useData();
  const [type, setType] = useState('Volunteer');
  const [form, setForm] = useState({ name: '', email: '', phone: '', experience: '', reason: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateData('applications', 'add', { ...form, type: `${type} Application`, date: new Date().toISOString() });
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', experience: '', reason: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="pt-24 animate-fade-in min-h-screen bg-gray-50 pb-20">
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Join Our Movement</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Whether you're looking to volunteer your time or gain professional experience through an internship, TeamCKB is the place for you.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-white rounded-2xl shadow-sm border border-gray-100">
            <button 
              onClick={() => setType('Volunteer')}
              className={`flex items-center space-x-2 px-8 py-3 rounded-xl font-bold transition-all ${
                type === 'Volunteer' ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <UserPlus className="w-5 h-5" />
              <span>Apply to Volunteer</span>
            </button>
            <button 
              onClick={() => setType('Internship')}
              className={`flex items-center space-x-2 px-8 py-3 rounded-xl font-bold transition-all ${
                type === 'Internship' ? 'bg-accent-600 text-white shadow-lg shadow-accent-500/30' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <Briefcase className="w-5 h-5" />
              <span>Apply for Internship</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="card bg-white p-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">Application Form</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors" 
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={form.email}
                    onChange={(e) => setForm({...form, email: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors" 
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  value={form.phone}
                  onChange={(e) => setForm({...form, phone: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors" 
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Prior Experience (if any)</label>
                <textarea 
                  rows="3"
                  value={form.experience}
                  onChange={(e) => setForm({...form, experience: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors" 
                  placeholder="Share your previous social work or professional background..."
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Reason to Join TeamCKB</label>
                <textarea 
                  required
                  rows="4"
                  value={form.reason}
                  onChange={(e) => setForm({...form, reason: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors" 
                  placeholder="Why do you want to be part of our team?"
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={submitted}
                className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center space-x-2 ${
                  submitted ? 'bg-green-600' : type === 'Volunteer' ? 'bg-primary-600 hover:bg-primary-500' : 'bg-accent-600 hover:bg-accent-500'
                }`}
              >
                {submitted ? (
                  <><CheckCircle className="w-5 h-5" /> <span>Application Submitted Successfully!</span></>
                ) : (
                  <>
                    <span>Submit {type} Application</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="card bg-primary-600 text-white p-10">
              <h3 className="text-2xl font-bold mb-6">Why join us?</h3>
              <ul className="space-y-6">
                <li className="flex items-start space-x-4">
                  <div className="bg-white/20 p-2 rounded-lg"><CheckCircle className="w-5 h-5" /></div>
                  <div>
                    <h4 className="font-bold">Networking</h4>
                    <p className="text-primary-100 text-sm mt-1">Connect with like-minded individuals and industry mentors.</p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="bg-white/20 p-2 rounded-lg"><CheckCircle className="w-5 h-5" /></div>
                  <div>
                    <h4 className="font-bold">Real Impact</h4>
                    <p className="text-primary-100 text-sm mt-1">Directly contribute to projects that change lives in your community.</p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="bg-white/20 p-2 rounded-lg"><CheckCircle className="w-5 h-5" /></div>
                  <div>
                    <h4 className="font-bold">Skill Building</h4>
                    <p className="text-primary-100 text-sm mt-1">Gain hands-on experience in leadership, communication, and more.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="card bg-accent-50 border-accent-100 p-8">
              <div className="flex items-center space-x-3 mb-4 text-accent-700">
                <HelpCircle className="w-6 h-6" />
                <h3 className="text-xl font-bold">Frequently Asked</h3>
              </div>
              <div className="space-y-4">
                <details className="group border-b border-accent-200 pb-4">
                  <summary className="font-bold text-gray-900 cursor-pointer list-none flex justify-between items-center outline-none">
                    <span>What's the process after applying?</span>
                    <span className="text-accent-600 group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-gray-600 text-sm mt-2">Our team will review your application and contact you for an interview within 5-7 working days.</p>
                </details>
                <details className="group border-b border-accent-200 pb-4">
                  <summary className="font-bold text-gray-900 cursor-pointer list-none flex justify-between items-center outline-none">
                    <span>Is this a paid internship?</span>
                    <span className="text-accent-600 group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-gray-600 text-sm mt-2">Currently, we offer unpaid, credit-bearing internships focused on social development and skill acquisition.</p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Apply;
