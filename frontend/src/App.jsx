import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from './firebase';
import { AnimatePresence, motion } from 'framer-motion';

// Components
import SplashScreen from './components/SplashScreen';
import Home from './components/Home';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Profile from './components/Profile';
import About from './components/About';
import Help from './components/Help';
import './index.css';

// Page Transition Wrapper
const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 15, filter: 'blur(10px)' }}
    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    exit={{ opacity: 0, y: -15, filter: 'blur(10px)' }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    style={{ width: '100%' }}
  >
    {children}
  </motion.div>
);

function AppContent() {
  const [activeUser, setActiveUser] = useState(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [showSplash, setShowSplash] = useState(true);
  const location = useLocation(); // Needed for AnimatePresence

  useEffect(() => {
    // Hide splash screen after 2 seconds
    const splashTimer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);
    return () => clearTimeout(splashTimer);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setActiveUser({
          email: user.email,
          uid: user.uid,
          isDemo: false
        });
      } else {
        setActiveUser(null);
      }
      setIsAuthChecking(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setActiveUser(null);
      alert('You have successfully logged out.');
    } catch (error) {
      console.error("Error signing out: ", error);
      alert('Failed to log out.');
    }
  };

  const handleDemoLogin = () => {
    setActiveUser({
      email: "demo@user.com",
      uid: "demo-123",
      isDemo: true
    });
  };

  if (isAuthChecking || showSplash) {
    return <SplashScreen />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-space)' }}>
      {/* GLOBAL NAVBAR */}
      <nav className="navbar">
        <Link to="/" className="nav-brand text-gradient">HeritageWeave</Link>
        <div className="nav-center">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About Us</Link>

          {activeUser && (
            <>
              <Link to="/dashboard" className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>Dashboard</Link>
              <Link to="/profile" className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}>Profile</Link>
              <Link to="/help" className={`nav-link ${location.pathname === '/help' ? 'active' : ''}`}>Help</Link>
            </>
          )}

        </div>
        <div className="nav-right">
          {activeUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="user-avatar-placeholder" title={activeUser.email}>
                {activeUser.email.charAt(0).toUpperCase()}
              </div>
              <button className="btn-outline btn-modern" onClick={handleLogout} style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
                Sign Out
              </button>
            </div>
          ) : (
            <Link to="/auth">
              <button className="btn-modern" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>Get Started</button>
            </Link>
          )}
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <div style={{ flex: 1, position: 'relative' }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* PUBLIC ROUTES */}
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />

            {/* AUTH ROUTE */}
            <Route path="/auth" element={
              activeUser && !activeUser.isDemo
                ? <Navigate to="/dashboard" />
                : <PageTransition><Auth onDemoLogin={handleDemoLogin} /></PageTransition>
            } />

            {/* PROTECTED ROUTES */}
            <Route path="/dashboard" element={activeUser ? <PageTransition><Dashboard activeUser={activeUser} /></PageTransition> : <Navigate to="/auth" />} />
            <Route path="/profile" element={activeUser ? <PageTransition><Profile activeUser={activeUser} /></PageTransition> : <Navigate to="/auth" />} />
            <Route path="/help" element={<PageTransition><Help activeUser={activeUser} /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;