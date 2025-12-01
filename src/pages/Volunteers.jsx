import React from 'react';
import { useData } from '../store/DataContext';
import { UserCheck, Star, Quote } from 'lucide-react';

const Volunteers = () => {
  const { volunteers, testimonials } = useData();

  // Mock volunteers if empty
  const displayVolunteers = volunteers.length > 0 ? volunteers : [
    { id: 1, name: 'Amit Verma', role: 'Social Lead', experience: '3 years', bio: 'Passionate about making education accessible to rural youth.' },
    { id: 2, name: 'Sneha Kapoor', role: 'Coordination', experience: '1.5 years', bio: 'Expert at organizing large scale community drives.' },
    { id: 3, name: 'Vikram Singh', role: 'Operations', experience: '2 years', bio: 'Focused on sustainability and environmental protection.' },
  ];

  const volunteerTestimonials = testimonials.filter(t => t.role === 'Volunteer');

  return (
    <div className="pt-24 animate-fade-in min-h-screen bg-white">
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Our Incredible Volunteers</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            The heart and soul of TeamCKB. Meet the dedicated individuals driving our mission forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {displayVolunteers.map((v) => (
            <div key={v.id} className="card group text-center">
              <div className="w-24 h-24 mx-auto rounded-full bg-primary-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <UserCheck className="w-10 h-10 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{v.name}</h3>
              <p className="text-primary-600 font-semibold mb-4">{v.role}</p>
              <div className="inline-flex items-center px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500 mb-6">
                <Star className="w-3 h-3 mr-1 text-yellow-500 fill-current" />
                <span>{v.experience} Exp</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed italic line-clamp-3">
                "{v.bio}"
              </p>
            </div>
          ))}
        </div>

        <div className="bg-primary-900 rounded-[40px] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">What our volunteers say</h2>
              <p className="text-primary-100/70 mb-8 leading-relaxed">
                Voices of change and inspiration from those who contribute their time and effort for the betterment of society.
              </p>
              <div className="flex space-x-4">
                <div className="text-center">
                  <div className="text-3xl font-bold">4.9/5</div>
                  <div className="text-xs text-primary-300 tracking-widest uppercase">Rating</div>
                </div>
                <div className="bg-primary-700 w-px h-10 self-center opacity-30"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold">100%</div>
                  <div className="text-xs text-primary-300 tracking-widest uppercase">Support</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              {volunteerTestimonials.map((t) => (
                <div key={t.id} className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-3xl relative">
                   <Quote className="absolute top-4 right-4 text-white/10 w-12 h-12" />
                   <p className="text-white text-lg mb-6 leading-relaxed italic">
                    "{t.text}"
                   </p>
                   <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-accent-500 flex items-center justify-center text-white font-bold mr-3">
                      {t.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{t.name}</h4>
                      <p className="text-xs text-primary-300">Volunteer since 2021</p>
                    </div>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Volunteers;
