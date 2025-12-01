import React, { useState, useEffect } from 'react';
import { useNavigate, Routes, Route, Link } from 'react-router-dom';
import { useData } from '../../store/DataContext';
import { 
  LayoutDashboard, Calendar, Briefcase, Users, FileText, 
  Plus, Trash2, LogOut, ChevronRight, Settings, Bell
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { drives, projects, volunteers, interns, applications, feedback, updateData } = useData();
  const [activeTab, setActiveTab] = useState('Overview');

  useEffect(() => {
    const auth = localStorage.getItem('teamckb_auth');
    if (auth !== 'admin') {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('teamckb_auth');
    navigate('/login');
  };

  const menuItems = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Drives', icon: Calendar },
    { name: 'Projects', icon: Briefcase },
    { name: 'Volunteers', icon: Users },
    { name: 'Interns', icon: Settings },
    { name: 'Applications', icon: FileText },
    { name: 'Feedback', icon: Bell },
  ];

  const StatCard = ({ title, count, color }) => (
    <div className="card p-6 flex items-center justify-between">
      <div>
        <h4 className="text-gray-500 text-sm font-medium">{title}</h4>
        <p className="text-3xl font-bold text-gray-900 mt-1">{count}</p>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${color}`}>
        <Plus className="w-5 h-5" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex animate-fade-in pt-20">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 hidden md:block">
        <div className="p-6">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Admin Menu</h2>
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === item.name 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-primary-600'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </button>
            ))}
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-semibold text-red-500 hover:bg-red-50 transition-all mt-10"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-10 max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">{activeTab}</h1>
            <p className="text-gray-500">Welcome back, Admin. Here's what's happening today.</p>
          </div>
          <button className="btn btn-primary flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add New</span>
          </button>
        </header>

        {activeTab === 'Overview' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <StatCard title="Total Drives" count={drives.length} color="bg-primary-500" />
              <StatCard title="Active Projects" count={projects.length} color="bg-accent-500" />
              <StatCard title="Applications" count={applications.length} color="bg-green-500" />
              <StatCard title="Feedback" count={feedback.length} color="bg-orange-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-xl font-bold mb-6">Recent Applications</h3>
                <div className="space-y-4">
                  {applications.slice(-5).reverse().map((app, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary-100 flex items-center justify-center rounded-lg text-primary-600 font-bold">
                          {app.name[0]}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-gray-900">{app.name}</p>
                          <p className="text-xs text-gray-500">{app.type}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold mb-6">Latest Feedback</h3>
                <div className="space-y-4">
                  {feedback.slice(-5).reverse().map((f, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex justify-between items-start mb-2">
                        <p className="font-bold text-sm">{f.name}</p>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
                          {f.project}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 italic line-clamp-2">"{f.text}"</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* List View for other tabs */}
        {['Drives', 'Projects', 'Volunteers', 'Interns'].includes(activeTab) && (
          <div className="card overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Name/Title</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Details</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {(activeTab === 'Drives' ? drives : 
                  activeTab === 'Projects' ? projects : 
                  activeTab === 'Volunteers' ? volunteers : interns).map((item) => (
                  <tr key={item.id} className="hover:bg-primary-50/10 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900">{item.title || item.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.date || item.role}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-500 line-clamp-1">{item.description || item.bio}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => updateData(activeTab.toLowerCase(), 'delete', item)}
                        className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
