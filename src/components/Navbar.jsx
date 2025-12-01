import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'NGO Hub', path: '/directory' },
    { name: 'Impact', path: '/impact' },
    { name: 'Volunteers', path: '/volunteers' },
    { name: 'Interns', path: '/interns' },
    { name: 'Apply', path: '/apply' },
    { name: 'Contact', path: '/contact' },
  ];

  const navStyle = {
    background: scrolled ? 'rgba(9, 9, 11, 0.97)' : 'rgba(9, 9, 11, 0.85)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
    boxShadow: scrolled ? '0 4px 40px rgba(0,0,0,0.5)' : 'none',
  };

  const mobileMenuStyle = {
    background: 'rgba(9, 9, 11, 0.99)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    borderTop: '1px solid rgba(255, 255, 255, 0.07)',
  };

  return (
    <nav className="fixed w-full z-50 transition-all duration-500" style={navStyle}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className={`flex justify-between items-center transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-primary-600 p-2.5 rounded-xl shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter" style={{ color: '#ffffff' }}>
              Team<span style={{ color: '#38bdf8' }}>CKB</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                style={{
                  color: location.pathname === link.path ? '#38bdf8' : 'rgba(255,255,255,0.6)',
                  fontSize: '10px',
                  fontWeight: '900',
                  textTransform: 'uppercase',
                  letterSpacing: '0.2em',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#ffffff'}
                onMouseLeave={e => e.currentTarget.style.color = location.pathname === link.path ? '#38bdf8' : 'rgba(255,255,255,0.6)'}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/login"
              className="px-6 py-2.5 rounded-xl text-white font-black uppercase tracking-widest active:scale-95 transition-all"
              style={{
                fontSize: '10px',
                background: '#0284c7',
                boxShadow: '0 8px 24px rgba(2,132,199,0.35)',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#0ea5e9'}
              onMouseLeave={e => e.currentTarget.style.background = '#0284c7'}
            >
              Login
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{ color: 'rgba(255,255,255,0.8)' }}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden animate-fade-in" style={mobileMenuStyle}>
          <div className="px-6 pt-6 pb-8 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-xl transition-all"
                style={{
                  fontSize: '10px',
                  fontWeight: '900',
                  textTransform: 'uppercase',
                  letterSpacing: '0.2em',
                  color: location.pathname === link.path ? '#38bdf8' : 'rgba(255,255,255,0.6)',
                  background: location.pathname === link.path ? 'rgba(56,189,248,0.08)' : 'transparent',
                }}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center py-4 rounded-xl text-white font-black uppercase transition-all"
                style={{
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  background: '#0284c7',
                }}
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
