import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Facebook, Twitter, Instagram, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="bg-primary-600 p-1.5 rounded-lg">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                TeamCKB
              </span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Empowering youth through community engagement, skill development, and impactful social initiatives.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-gray-900 font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-600 hover:text-primary-600 text-sm">About Us</Link></li>
              <li><Link to="/projects" className="text-gray-600 hover:text-primary-600 text-sm">Our Projects</Link></li>
              <li><Link to="/apply" className="text-gray-600 hover:text-primary-600 text-sm">Join Us</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-primary-600 text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 font-bold mb-6">Resources</h3>
            <ul className="space-y-4">
              <li><Link to="/volunteers" className="text-gray-600 hover:text-primary-600 text-sm">Volunteers</Link></li>
              <li><Link to="/interns" className="text-gray-600 hover:text-primary-600 text-sm">Internships</Link></li>
              <li><Link to="/login" className="text-gray-600 hover:text-primary-600 text-sm">Admin Portal</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-primary-600" />
                <span>info@teamckb.com</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-600">
                <Phone className="w-4 h-4 text-primary-600" />
                <span>+91 98765 43210</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} TeamCKB. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary-600">Privacy Policy</a>
            <a href="#" className="hover:text-primary-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
