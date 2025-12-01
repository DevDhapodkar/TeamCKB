import React, { useState } from 'react';
import { useData } from '../store/DataContext';
import { Terminal, Code, Users, Star, Send, ShieldCheck } from 'lucide-react';

const Interns = () => {
  const { interns, testimonials, updateData } = useData();
  const [feedback, setFeedback] = useState({ name: '', email: '', project: '', text: '', rating: 5 });
  const [submitted, setSubmitted] = useState(false);

  // Mock interns if empty
  const displayInterns = interns.length > 0 ? interns : [
    { id: 1, name: 'Priya Reddy', role: 'Tech Intern', school: 'IIT Bombay', bio: 'Developing the open data portal for rural education tracking.' },
    { id: 2, name: 'Karan Mehra', role: 'Design Intern', school: 'NID', bio: 'Creating visual campaigns for our mental health awareness project.' },
  ];

  const internTestimonials = testimonials.filter(t => t.role === 'Intern');

  const handleSubmit = (e) => {
    e.preventDefault();
    updateData('feedback', 'add', { ...feedback, type: 'Intern Feedback', date: new Date().toISOString() });
    setSubmitted(true);
    setFeedback({ name: '', email: '', project: '', text: '', rating: 5 });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="pt-24 animate-fade-in min-h-screen bg-white">
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Internship Program</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Bridging the gap between academic learning and real-world impact. See what our talented interns are building.
            </p>
          </div>
          <a href="#feedback" className="btn btn-outline">
            Give Feedback
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          {displayInterns.map((i) => (
            <div key={i.id} className="card group overflow-hidden p-0 flex flex-col md:flex-row items-stretch">
              <div className="md:w-1/3 bg-primary-600 flex flex-col items-center justify-center p-8 text-white">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-4 backdrop-blur-sm">
                  <Terminal className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-center text-sm">{i.name}</h4>
                <p className="text-xs text-primary-200 uppercase tracking-widest mt-1">{i.role}</p>
              </div>
              <div className="md:w-2/3 p-8">
                <div className="flex items-center mb-4">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Institute:</span>
                  <span className="ml-2 text-sm font-semibold text-gray-700">{i.school}</span>
                </div>
                <p className="text-gray-600 italic leading-relaxed mb-6">"{i.bio}"</p>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3, 4, 5].map(n => (
                    <Star key={n} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Experience Section */}
        <div className="mb-24">
           <h2 className="text-3xl font-bold text-gray-900 mb-12">Intern Stories</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {internTestimonials.map(t => (
                <div key={t.id} className="card bg-gray-50 border-none">
                  <div className="p-3 bg-white rounded-xl inline-block mb-6 shadow-sm border border-gray-100 text-primary-600">
                    <Users className="w-6 h-6" />
                  </div>
                  <p className="text-gray-600 italic mb-8">"{t.text}"</p>
                  <div className="font-bold text-gray-900">{t.name}</div>
                  <div className="text-xs text-primary-600 uppercase tracking-widest">Alumni Intern</div>
                </div>
              ))}
           </div>
        </div>

        {/* Feedback Form */}
        <section id="feedback" className="py-24 bg-gray-900 rounded-[40px] text-white">
          <div className="max-w-3xl mx-auto px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-500 rounded-2xl mb-6 shadow-lg shadow-primary-500/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-4xl font-bold mb-4">Feedback Form for Interns</h2>
              <p className="text-gray-400">Help us improve our internship program with your honest feedback.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">FullName</label>
                  <input 
                    required
                    type="text" 
                    value={feedback.name}
                    onChange={(e) => setFeedback({...feedback, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors" 
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                  <input 
                    required
                    type="email" 
                    value={feedback.email}
                    onChange={(e) => setFeedback({...feedback, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors" 
                    placeholder="jane@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Project Worked On</label>
                <input 
                  required
                  type="text" 
                  value={feedback.project}
                  onChange={(e) => setFeedback({...feedback, project: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors" 
                  placeholder="e.g. Web Development, Mental Health Drive"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Your Feedback</label>
                <textarea 
                  required
                  rows="4"
                  value={feedback.text}
                  onChange={(e) => setFeedback({...feedback, text: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors" 
                  placeholder="Tell us about your experience..."
                ></textarea>
              </div>
              <button 
                type="submit" 
                className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center space-x-2 ${
                  submitted ? 'bg-green-600' : 'bg-primary-600 hover:bg-primary-500'
                }`}
              >
                {submitted ? (
                  <><span>Thank you for your feedback!</span></>
                ) : (
                  <>
                    <span>Submit Feedback</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </section>
      </section>
    </div>
  );
};

export default Interns;
