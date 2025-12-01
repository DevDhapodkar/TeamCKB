import React from 'react';
import { useData } from '../store/DataContext';
import { Heart, Users, Target, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const { drives, testimonials } = useData();

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-accent-900 text-white">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-400 rounded-full blur-[150px]"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-primary-500/20 rounded-full border border-primary-500/30 text-primary-300">
            Making a difference since 2020
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight">
            Empowering Youth, <br />
            <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
              Transforming Lives.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-primary-50/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            TeamCKB is dedicated to fostering social change through collaborative community projects and professional development opportunities for youth.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/apply" className="btn bg-white text-primary-900 hover:bg-primary-50">
              Join as Volunteer
            </Link>
            <Link to="/about" className="btn btn-outline text-white border-white hover:bg-white/10">
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">500+</h3>
              <p className="text-gray-500">Active Volunteers</p>
            </div>
            <div className="card text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent-50 text-accent-600 mb-6 group-hover:bg-accent-600 group-hover:text-white transition-all duration-500">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">50+</h3>
              <p className="text-gray-500">Successful Projects</p>
            </div>
            <div className="card text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">10k+</h3>
              <p className="text-gray-500">Lives Impacted</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Drives Teaser */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Upcoming Drives</h2>
              <p className="text-gray-600">Be part of our next big initiative.</p>
            </div>
            <Link to="/projects" className="hidden md:flex items-center space-x-2 text-primary-600 font-semibold hover:translate-x-1 transition-transform">
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {drives.slice(0, 2).map((drive) => (
              <div key={drive.id} className="card group">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-14 h-14 bg-primary-100 rounded-xl flex flex-col items-center justify-center text-primary-700 font-bold">
                    <Calendar className="w-5 h-5 mb-1" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {drive.title}
                    </h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{drive.description}</p>
                    <div className="flex items-center text-sm text-gray-400">
                      <span>{drive.location}</span>
                      <span className="mx-2">•</span>
                      <span>{drive.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16 tracking-tight">Experience & Feedback</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="p-8 rounded-3xl bg-gray-50 border border-gray-100 relative">
                <span className="absolute top-6 left-6 text-6xl text-primary-200 font-serif opacity-30">"</span>
                <p className="relative z-10 text-gray-600 text-lg italic mb-6 leading-relaxed">
                  {t.text}
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-600 rounded-full mr-4 flex items-center justify-center text-white font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <p className="text-sm text-primary-600">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
