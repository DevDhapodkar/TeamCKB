import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ChevronRight, AlertCircle, Heart } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Mock Authentication
    setTimeout(() => {
      if (email === 'admin@teamckb.com' && password === 'admin123') {
        localStorage.setItem('teamckb_auth', 'admin');
        navigate('/admin');
      } else if (email === 'user@teamckb.com' && password === 'user123') {
        localStorage.setItem('teamckb_auth', 'user');
        navigate('/');
      } else {
        setError('Invalid credentials. Hint: admin@teamckb.com / admin123');
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex animate-fade-in bg-white pt-20">
      <div className="hidden lg:flex lg:w-1/2 bg-primary-600 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-[100px] -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-400 rounded-full blur-[100px] -ml-48 -mb-48"></div>
        </div>
        <div className="relative z-10 text-center text-white px-20">
          <div className="inline-flex p-4 rounded-3xl bg-white/10 backdrop-blur-lg mb-12">
            <Heart className="w-16 h-16" />
          </div>
          <h2 className="text-5xl font-extrabold mb-8 tracking-tight">Welcome Back to TeamCKB</h2>
          <p className="text-xl text-primary-100 leading-relaxed max-w-lg mx-auto">
            Manage your profile, view upcoming drives, and stay connected with our community.
          </p>
        </div>
      </div>
      
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-24">
        <div className="max-w-md w-full mx-auto">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Member Login</h1>
          <p className="text-gray-500 mb-10">Sign in to access your personalized portal.</p>
          
          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center space-x-3 text-red-600 animate-slide-up">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <input 
                  required
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-12 py-4 focus:outline-none focus:border-primary-500 transition-colors" 
                  placeholder="name@example.com"
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input 
                  required
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-12 py-4 focus:outline-none focus:border-primary-500 transition-colors" 
                  placeholder="••••••••"
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                <span className="text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-primary-600 font-bold hover:underline">Forgot Password?</a>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center space-x-2 ${
                loading ? 'bg-gray-400' : 'bg-primary-600 hover:bg-primary-500 shadow-lg shadow-primary-500/30'
              }`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
          
          <div className="mt-12 text-center text-sm text-gray-500">
            Don't have an account? <a href="/apply" className="text-primary-600 font-bold hover:underline">Join TeamCKB today</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
