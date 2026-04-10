import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, googleProvider } from '../firebase'; // 👈 Using Real Firebase
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup
} from "firebase/auth";

// Accept the onDemoLogin prop from App.jsx
function Auth({ onDemoLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [storyIndex, setStoryIndex] = useState(0);

  const navigate = useNavigate();

  const stories = [
    "AI is powerful. But not always accurate.",
    "History deserves better representation.",
    "Welcome to the Cultural Intelligence Engine."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStoryIndex((prev) => (prev + 1) % stories.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getPasswordStrength = () => {
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 6) strength += 33;
    if (password.match(/[A-Z]/) && password.match(/[0-9]/)) strength += 33;
    if (password.match(/[^A-Za-z0-9]/)) strength += 34;
    return strength;
  };

  // 🔥 REAL FIREBASE EMAIL LOGIN
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isLogin && password !== confirmPassword) {
      return setError("Passwords do not match. Please try again.");
    }

    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      if (err.code === 'auth/invalid-credential') setError("Invalid email or password.");
      else if (err.code === 'auth/email-already-in-use') setError("An account with this email already exists.");
      else if (err.code === 'auth/weak-password') setError("Password should be at least 6 characters.");
      else setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 REAL FIREBASE GOOGLE LOGIN
  const handleGoogleAuth = async () => {
    setError("");
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Google authentication failed.");
      setLoading(false);
    }
  };

  // 🔥 THE DEMO BYPASS
  const handleDemoBypass = () => {
    if (onDemoLogin) onDemoLogin();
    navigate("/dashboard");
  };

  return (
    <div className="auth-split-layout">
      {/* LEFT SIDE (Visuals) */}
      <div className="auth-left">
        <div className="visual-engine">
          <div className="floating-shape shape-cube">❌ Bias Detected</div>
          <div className="floating-shape shape-sphere">🧠 Processing</div>
          <div className="floating-shape shape-torus">✅ Accuracy Secured</div>
        </div>
        <div className="story-container">
          <h1 className="brand-logo">HeritageWeave</h1>
          <p key={storyIndex} className="story-text slide-up">{stories[storyIndex]}</p>
        </div>
      </div>

      {/* RIGHT SIDE (Forms) */}
      <div className="auth-right">
        <div className="glass-form-card">
          <div className="form-header">
            <h2>{isLogin ? "Welcome Back" : "Join HeritageWeave"}</h2>
            <p className="microcopy">
              {isLogin ? "Continue weaving history." : "Start building accurate history with AI."}
            </p>
          </div>

          {error && <div className="error-pulse-box">⚠️ {error}</div>}

          <form onSubmit={handleEmailSubmit} className="smart-form">
            {!isLogin && (
              <div className="input-wrapper">
                <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required={!isLogin} />
              </div>
            )}
            <div className="input-wrapper">
              <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="input-wrapper">
              <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            {!isLogin && password && (
              <div className="strength-meter">
                <div className="strength-bar" style={{ width: `${getPasswordStrength()}%`, background: getPasswordStrength() > 66 ? '#10b981' : getPasswordStrength() > 33 ? '#f59e0b' : '#ef4444' }}></div>
              </div>
            )}

            {!isLogin && (
              <div className="input-wrapper">
                <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required={!isLogin} />
              </div>
            )}

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Authenticating..." : (isLogin ? "Enter the Engine" : "Initialize Account")}
            </button>
          </form>

          <div className="divider"><span>OR</span></div>

          <div className="social-buttons">
            <button type="button" onClick={handleGoogleAuth} className="btn-social google" disabled={loading}>
              Continue with Google
            </button>
          </div>

          <button type="button" onClick={handleDemoBypass} className="btn-demo" disabled={loading}>
            🧪 Try Demo Without Login
          </button>

          <div className="auth-toggle-wrapper">
            <div className="toggle-bg">
              <button type="button" className={isLogin ? "active" : ""} onClick={() => { setIsLogin(true); setError(""); }}>Login</button>
              <button type="button" className={!isLogin ? "active" : ""} onClick={() => { setIsLogin(false); setError(""); }}>Register</button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* Same CSS as before */
        .auth-split-layout { display: flex; min-height: calc(100vh - 75px); background: #020617; font-family: 'Inter', system-ui, sans-serif; overflow: hidden; }
        .auth-left { flex: 1; position: relative; display: flex; flex-direction: column; justify-content: center; padding: 4rem; background: radial-gradient(circle at 30% 50%, rgba(79, 70, 229, 0.15) 0%, #020617 70%); }
        .auth-right { flex: 1; display: flex; align-items: center; justify-content: center; padding: 2rem; z-index: 10; }
        @media (max-width: 900px) { .auth-left { display: none; } }
        .visual-engine { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; overflow: hidden; z-index: 0; }
        .floating-shape { position: absolute; padding: 1rem 1.5rem; border-radius: 12px; font-weight: bold; font-size: 0.9rem; backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); animation: float-slow 8s infinite alternate ease-in-out; }
        .shape-cube { background: rgba(239, 68, 68, 0.2); color: #fca5a5; top: 20%; left: 15%; animation-delay: 0s; }
        .shape-sphere { background: rgba(59, 130, 246, 0.2); color: #93c5fd; top: 50%; right: 20%; animation-delay: -3s; }
        .shape-torus { background: rgba(16, 185, 129, 0.2); color: #6ee7b7; bottom: 20%; left: 30%; animation-delay: -6s; }
        @keyframes float-slow { 0% { transform: translateY(0) rotate(0deg); } 100% { transform: translateY(-30px) rotate(5deg); } }
        .story-container { position: relative; z-index: 1; max-width: 500px; }
        .brand-logo { font-size: 3.5rem; font-weight: 800; color: white; margin-bottom: 2rem; background: linear-gradient(to right, #818cf8, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .story-text { font-size: 1.8rem; color: #cbd5e1; line-height: 1.4; font-weight: 300; }
        .slide-up { animation: slideUpFade 0.8s forwards ease-out; }
        @keyframes slideUpFade { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .glass-form-card { width: 100%; max-width: 480px; background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 3rem 2.5rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }
        .form-header { text-align: center; margin-bottom: 2rem; }
        .form-header h2 { color: white; font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem; }
        .microcopy { color: #94a3b8; font-size: 1rem; }
        .error-pulse-box { background: rgba(239, 68, 68, 0.1); color: #fca5a5; padding: 1rem; border-radius: 12px; border: 1px solid rgba(239, 68, 68, 0.4); margin-bottom: 1.5rem; text-align: center; font-size: 0.95rem; animation: pulse-red 2s infinite; }
        @keyframes pulse-red { 0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); } 70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); } 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); } }
        .smart-form { display: flex; flex-direction: column; gap: 1rem; }
        .input-wrapper input { width: 100%; background: rgba(2, 6, 23, 0.5); border: 1px solid #334155; color: white; padding: 1rem 1.25rem; border-radius: 12px; font-size: 1rem; outline: none; transition: all 0.3s ease; }
        .input-wrapper input:focus { border-color: #4f46e5; background: rgba(2, 6, 23, 0.8); box-shadow: 0 0 15px rgba(79, 70, 229, 0.3); }
        .strength-meter { height: 4px; background: #334155; border-radius: 2px; margin-top: -0.5rem; margin-bottom: 0.5rem; overflow: hidden; }
        .strength-bar { height: 100%; transition: all 0.3s ease; }
        .btn-primary { background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%); color: white; border: none; padding: 1.25rem; border-radius: 12px; font-size: 1.1rem; font-weight: 700; cursor: pointer; margin-top: 1rem; transition: all 0.3s ease; box-shadow: 0 10px 20px -10px rgba(79, 70, 229, 0.5); }
        .btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 15px 25px -10px rgba(79, 70, 229, 0.6); filter: brightness(1.1); }
        .btn-primary:disabled { opacity: 0.7; cursor: not-allowed; }
        .divider { display: flex; align-items: center; margin: 2rem 0; color: #475569; font-size: 0.85rem; font-weight: bold; }
        .divider::before, .divider::after { content: ''; flex: 1; border-bottom: 1px solid #334155; }
        .divider span { padding: 0 1rem; }
        .social-buttons { display: flex; gap: 1rem; margin-bottom: 1.5rem; }
        .btn-social { flex: 1; padding: 0.8rem; border-radius: 10px; font-weight: 600; font-size: 0.9rem; cursor: pointer; border: 1px solid transparent; transition: 0.2s; }
        .google { background: white; color: #1e293b; }
        .google:hover:not(:disabled) { background: #f8fafc; transform: translateY(-1px); }
        .btn-demo { width: 100%; background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3); color: #34d399; padding: 1rem; border-radius: 12px; font-weight: 600; cursor: pointer; transition: 0.2s; margin-bottom: 2rem; }
        .btn-demo:hover:not(:disabled) { background: rgba(16, 185, 129, 0.2); transform: translateY(-1px); }
        .auth-toggle-wrapper { display: flex; justify-content: center; }
        .toggle-bg { background: rgba(2, 6, 23, 0.6); border: 1px solid #334155; padding: 0.4rem; border-radius: 16px; display: inline-flex; }
        .toggle-bg button { background: transparent; border: none; color: #94a3b8; padding: 0.6rem 1.5rem; border-radius: 12px; font-weight: 600; cursor: pointer; transition: 0.3s; }
        .toggle-bg button.active { background: #334155; color: white; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
      `}</style>
    </div>
  );
}

export default Auth;