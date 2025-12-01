import React from 'react';
import { Target, Shield, Zap, CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24 animate-fade-in">
      {/* Header */}
      <section className="py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6">About TeamCKB</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We are a youth-led organization dedicated to creating sustainable social impact through innovation and community service.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-xl mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8 tracking-tight">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                To empower young individuals to become active changemakers in their communities by providing platform, resources, and mentorship.
              </p>
              <ul className="space-y-4">
                {[
                  'Foster community engagement',
                  'Promote skill development',
                  'Drive environmental sustainability',
                  'Support quality education for all'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-primary-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="card bg-accent-50/50 border-accent-100 flex flex-col justify-center text-center p-12">
                <Shield className="w-10 h-10 text-accent-600 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900">Integrity</h3>
              </div>
              <div className="card bg-primary-50/50 border-primary-100 flex flex-col justify-center text-center p-12 mt-12">
                <Zap className="w-10 h-10 text-primary-600 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900">Impact</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History/Story */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Our Journey</h2>
          <div className="space-y-12">
            {[
              { year: '2020', title: 'Founded', desc: 'TeamCKB started as a small group of students wanting to help during the pandemic.' },
              { year: '2021', title: 'Expansion', desc: 'Reached over 100 volunteers and launched our first district-wide drive.' },
              { year: '2022', title: 'Recognition', desc: 'Awarded for "Outstanding Youth Contribution" in social service.' },
              { year: '2023', title: 'Professional Growth', desc: 'Launched our Internship Program to bridge the gap between education and social work.' }
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col md:flex-row items-center md:text-left gap-8">
                <div className="text-4xl font-black text-primary-200 w-32 shrink-0">{step.year}</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
