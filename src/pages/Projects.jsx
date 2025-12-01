import React from 'react';
import { useData } from '../store/DataContext';
import { Briefcase, Calendar, MapPin, Tag } from 'lucide-react';

const Projects = () => {
  const { projects, drives } = useData();

  return (
    <div className="pt-24 animate-fade-in min-h-screen bg-gray-50">
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight text-center md:text-left">Our Initiatives</h1>
          <p className="text-gray-600 max-w-2xl text-center md:text-left">
            Exploring our ongoing projects and successful past campaigns across various domains of social impactful work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="card group hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-xl bg-primary-100 text-primary-600">
                  <Briefcase className="w-6 h-6" />
                </div>
                <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                  project.status === 'Ongoing' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {project.status}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{project.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {project.description}
              </p>
              <button className="text-primary-600 font-semibold text-sm flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                <span>Learn more</span>
                <span>→</span>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-24 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight text-center md:text-left">All Drives</h2>
          <p className="text-gray-600 max-w-2xl text-center md:text-left">
            Specific events and community service drives organized by TeamCKB.
          </p>
        </div>

        <div className="space-y-6">
          {drives.map((drive) => (
            <div key={drive.id} className="card md:flex items-center justify-between gap-8 py-8">
              <div className="flex items-center space-x-6 mb-4 md:mb-0">
                <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400">
                  <Calendar className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{drive.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center space-x-1"><MapPin className="w-4 h-4" /> <span>{drive.location}</span></span>
                    <span className="flex items-center space-x-1"><Tag className="w-4 h-4" /> <span>Community</span></span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-lg font-bold text-primary-600 mb-1">Upcoming</span>
                <span className="text-sm text-gray-400">{drive.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
