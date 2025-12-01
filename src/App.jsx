import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Volunteers from './pages/Volunteers';
import Interns from './pages/Interns';
import Apply from './pages/Apply';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/Dashboard';
import Directory from './pages/Directory';
import Impact from './pages/Impact';
import NGODetails from './pages/NGODetails';
import RegisterNGO from './pages/RegisterNGO';
import { DataProvider } from './store/DataContext';

function App() {
  console.log('App component rendering');
  return (
    <DataProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/volunteers" element={<Volunteers />} />
              <Route path="/interns" element={<Interns />} />
              <Route path="/apply" element={<Apply />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin/*" element={<AdminDashboard />} />
              <Route path="/directory" element={<Directory />} />
              <Route path="/impact" element={<Impact />} />
              <Route path="/ngo/:id" element={<NGODetails />} />
              <Route path="/register-ngo" element={<RegisterNGO />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </DataProvider>
  );
}

export default App;
