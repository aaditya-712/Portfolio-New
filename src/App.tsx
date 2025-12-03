import { useState, useEffect } from 'react';
import Header from './components/Header';
import Landing from './components/Landing';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import AdminAuth from './components/AdminAuth';

function App() {
  const [adminMode, setAdminMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if admin session exists
    const adminSession = localStorage.getItem('adminSession');
    if (adminSession) {
      setIsAuthenticated(true);
      setAdminMode(true);
    }

    // Listen for admin toggle shortcut (Ctrl+Shift+A)
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        setAdminMode(!adminMode);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [adminMode]);

  const handleAdminLogin = () => {
    localStorage.setItem('adminSession', 'true');
    setIsAuthenticated(true);
    setAdminMode(true);
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('adminSession');
    setIsAuthenticated(false);
    setAdminMode(false);
  };

  if (adminMode && !isAuthenticated) {
    return <AdminAuth onLogin={handleAdminLogin} />;
  }

  if (adminMode && isAuthenticated) {
    return <AdminDashboard onLogout={handleAdminLogout} />;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Header />
      <Landing />
      <About />
      <Projects />
      <Skills />
      <Resume />
      <Contact />
      <Footer />
      
      {/* Admin toggle button */}
      <button
        onClick={() => setAdminMode(true)}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-cyan-400 transition-all duration-200 backdrop-blur-sm"
        title="Click to enter admin mode (Ctrl+Shift+A)"
      >
        ⚙️
      </button>
    </div>
  );
}

export default App;