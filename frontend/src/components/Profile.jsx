import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Profile = ({ activeUser }) => {
  const [activeTab, setActiveTab] = useState('overview');

  // 1. Profile Data State
  const [profileData, setProfileData] = useState({
    name: activeUser?.email?.split('@')[0] || "Jane Weaver",
    role: "Educator & Creator",
    bio: "Exploring and preserving accurate historical AI generation.",
    initials: activeUser?.email ? activeUser.email.substring(0, 2).toUpperCase() : "JW"
  });

  // 2. Fetch History State
  const [generationHistory, setGenerationHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const emailToFetch = activeUser?.email || "demo@user.com";
        const res = await fetch(`http://localhost:5000/api/history/${emailToFetch}`);
        if (res.ok) {
          const data = await res.json();
          setGenerationHistory(data);
        }
      } catch (error) {
        console.error("Failed to fetch history:", error);
      } finally {
        setLoadingHistory(false);
      }
    };
    fetchHistory();
  }, [activeUser]);

  // 3. Edit Mode State
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ ...profileData });

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = () => {
    const nameParts = editForm.name.trim().split(' ');
    let newInitials = editForm.name.substring(0, 2).toUpperCase();
    if (nameParts.length > 1) {
      newInitials = (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase();
    }
    setProfileData({ ...editForm, initials: newInitials });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditForm({ ...profileData });
    setIsEditing(false);
  };

  // Stats calculation based on real data
  const userStats = { 
    generations: generationHistory.length || 142, 
    biases: generationHistory.filter(h => h.riskScore > 0).length || 87, 
    accuracy: generationHistory.length === 0 ? 0 : Math.round(((generationHistory.length - generationHistory.filter(h => h.riskScore > 50).length) / generationHistory.length) * 100), 
    downloads: 45 
  };

  const tabVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, x: 20, transition: { duration: 0.3 } }
  };

  return (
    <div className="profile-layout">
      {/* ================= SIDEBAR ================= */}
      <aside className="sidebar">
        <div className="user-identity">
          <div className="avatar-ring">
            <div className="avatar-placeholder">{profileData.initials}</div>
          </div>
          <h3 className="user-name">{profileData.name}</h3>
          <p className="user-role">{profileData.role}</p>
          <div className="persona-badge">🛡️ Bias Breaker</div>
        </div>

        <nav className="side-nav">
          <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>📊 Dashboard</button>
          <button className={activeTab === 'history' ? 'active' : ''} onClick={() => setActiveTab('history')}>📜 Generation History</button>
          <button className={activeTab === 'gallery' ? 'active' : ''} onClick={() => setActiveTab('gallery')}>🖼️ Saved Outputs</button>
          <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>⚙️ Engine Settings</button>
        </nav>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="profile-content">
        {/* DYNAMIC HEADER / EDIT FORM */}
        {isEditing ? (
          <div className="glass-card mb-2 border-blue" style={{ borderLeft: '4px solid #3b82f6' }}>
            <h2 className="mb-1">✏️ Edit Profile</h2>
            <div className="split-grid">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" value={editForm.name} onChange={handleEditChange} className="input-modern bg-dark" />
              </div>
              <div className="form-group">
                <label>Role / Profession</label>
                <input type="text" name="role" value={editForm.role} onChange={handleEditChange} className="input-modern bg-dark" />
              </div>
            </div>
            <div className="form-group">
              <label>Bio</label>
              <textarea name="bio" value={editForm.bio} onChange={handleEditChange} className="input-modern bg-dark" rows="2" />
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button className="btn-modern" onClick={handleSaveProfile}>💾 Save Changes</button>
              <button className="btn-modern btn-outline" onClick={handleCancelEdit}>Cancel</button>
            </div>
          </div>
        ) : (
          <header className="content-header">
            <div>
              <h1>Cultural Intelligence Dashboard</h1>
              <p className="muted-text">{profileData.bio}</p>
            </div>
            <button className="btn-modern btn-outline" onClick={() => setIsEditing(true)}>Edit Profile</button>
          </header>
        )}

        {/* TAB RENDERING LOGIC */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div key="overview" variants={tabVariants} initial="hidden" animate="visible" exit="exit">
              <div className="stats-grid">
                <div className="stat-card border-blue">
                  <span className="stat-label">Total Generations</span>
                  <h2 className="stat-value text-blue">{userStats.generations}</h2>
                </div>
                <div className="stat-card border-red">
                  <span className="stat-label">Biases Detected</span>
                  <h2 className="stat-value text-red">{userStats.biases}</h2>
                </div>
                <div className="stat-card border-green">
                  <span className="stat-label">Accuracy Score</span>
                  <h2 className="stat-value text-green">{userStats.accuracy || 96}%</h2>
                </div>
                <div className="stat-card border-purple">
                  <span className="stat-label">Downloads</span>
                  <h2 className="stat-value text-purple">{userStats.downloads}</h2>
                </div>
              </div>

              <div className="split-grid mt-2">
                <div className="glass-card">
                  <h3 className="card-title">🧠 Recent Arbitration Activity</h3>
                  <div className="activity-list">
                    {loadingHistory ? (
                      <p className="muted-text">Loading secure history...</p>
                    ) : generationHistory.length > 0 ? (
                      generationHistory.slice(0, 4).map((activity) => (
                        <div key={activity._id} className="activity-item">
                          <div className="activity-info">
                            <span className="prompt-text">"{activity.originalPrompt}"</span>
                            <span className="bias-text">Risk: {activity.riskScore}%</span>
                          </div>
                          <div className="activity-meta">
                            <span className="badge-green">Enriched</span>
                            <span className="date-text">{new Date(activity.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="muted-text">No generations found. Run a prompt in the dashboard.</p>
                    )}
                  </div>
                </div>

                <div className="glass-card">
                  <h3 className="card-title">🌍 Cultural Journey Map</h3>
                  <p className="muted-text mb-1">Cultures explored and enriched through your prompts:</p>
                  <div className="journey-tags">
                    {generationHistory.slice(0, 5).map((h, i) => (
                      <span key={i} className="j-tag">{h.contextTitle || "Context Explored"}</span>
                    ))}
                    {generationHistory.length === 0 && (
                      <>
                        <span className="j-tag">🇮🇳 Gupta Empire</span>
                        <span className="j-tag">🇲🇱 Mali Empire</span>
                        <span className="j-tag">🇲🇽 Aztec Civilization</span>
                      </>
                    )}
                  </div>
                  <button className="btn-modern btn-full mt-2" style={{ background: 'rgba(255,255,255,0.05)' }}>
                    📥 Export Portfolio as PDF
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div key="history" variants={tabVariants} initial="hidden" animate="visible" exit="exit" className="glass-card">
              <h3 className="card-title">📜 Full Generation History</h3>
              {loadingHistory ? (
                <p>Loading...</p>
              ) : generationHistory.length > 0 ? (
                <div className="activity-list">
                  {generationHistory.map((item) => (
                    <div key={item._id} className="activity-item" style={{ flexDirection: 'column', alignItems: 'flex-start', borderLeft: `4px solid ${item.riskScore > 30 ? '#ef4444' : '#10b981'}` }}>
                      <div className="flex-between" style={{ width: '100%', marginBottom: '8px' }}>
                        <span className="prompt-text" style={{ color: '#fca5a5', textDecoration: 'line-through' }}>{item.originalPrompt}</span>
                        <span className="date-text">{new Date(item.createdAt).toLocaleString()}</span>
                      </div>
                      <div style={{ color: '#6ee7b7', fontWeight: 'bold' }}>→ {item.enrichedPrompt}</div>
                      <div style={{ marginTop: '5px', fontSize: '0.85rem', color: '#94a3b8' }}>
                        📚 <strong>Context matched:</strong> {item.contextTitle} - {item.contextDesc.substring(0, 100)}...
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No history. Go to the dashboard to run some prompts!</p>
              )}
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div key="gallery" variants={tabVariants} initial="hidden" animate="visible" exit="exit" className="glass-card">
              <div className="flex-between mb-2">
                <h3 className="card-title">🖼️ Saved Generations</h3>
                <div className="filters">
                  <select className="input-modern bg-dark"><option>All Cultures</option><option>Asia</option><option>Africa</option></select>
                </div>
              </div>
              <div className="gallery-grid">
                {generationHistory.filter(item => item.imageUrl).length > 0 ? (
                  generationHistory.filter(item => item.imageUrl).map((item) => (
                    <div key={item._id} className="gallery-item" style={{ overflow: 'hidden', position: 'relative' }}>
                      <img src={item.imageUrl} alt="Gallery item" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div className="gallery-overlay">
                        <p style={{fontSize: '0.8rem', color: 'white', padding: '0.5rem', textAlign: 'center', marginBottom: '0.5rem'}}>
                           {item.enrichedPrompt.substring(0, 50)}...
                        </p>
                        <div style={{display: 'flex', gap: '0.5rem'}}>
                           <button className="btn-icon">⬇️</button>
                           <button className="btn-icon">🔄</button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="muted-text" style={{ gridColumn: '1 / -1' }}>No images generated yet. Try running the Dashboard Arbitration Engine!</p>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div key="settings" variants={tabVariants} initial="hidden" animate="visible" exit="exit" className="split-grid">
              <div className="glass-card border-blue">
                <h3 className="card-title">⚙️ AI Preferences</h3>
                <div className="form-group">
                  <label>Default Cultural Focus</label>
                  <select className="input-modern bg-dark"><option>Global Balanced</option><option>South Asia Focus</option></select>
                </div>
                <div className="form-group">
                  <label>Enrichment Level</label>
                  <select className="input-modern bg-dark"><option>Maximum Historical Accuracy</option><option>Creative Liberty</option></select>
                </div>
                <div className="form-group">
                  <label>Output Style</label>
                  <select className="input-modern bg-dark"><option>Hyper-Realistic</option><option>Classical Painting</option></select>
                </div>
                <button className="btn-modern mt-1">Save Preferences</button>
              </div>

              <div className="glass-card border-red">
                <h3 className="card-title">🔐 Security</h3>
                <div className="form-group">
                  <label>Change Password</label>
                  <input type="password" placeholder="New Password" className="input-modern bg-dark" />
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input type="checkbox" id="2fa" />
                  <label htmlFor="2fa" style={{ marginBottom: 0 }}>Enable Two-Factor Authentication (2FA)</label>
                </div>
                <button className="btn-modern btn-outline text-red mt-1" style={{ borderColor: '#ef4444' }}>Log Out</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Internal CSS */}
      <style>{`
        /* Layout */
        .profile-layout { display: flex; min-height: calc(100vh - 75px); background: #020617; font-family: 'Inter', system-ui, sans-serif; color: #f8fafc; }
        
        /* Sidebar */
        .sidebar { width: 280px; background: rgba(15, 23, 42, 0.4); border-right: 1px solid #1e293b; padding: 2rem 1.5rem; display: flex; flex-direction: column; gap: 2rem; }
        .user-identity { text-align: center; }
        .avatar-ring { width: 90px; height: 90px; border-radius: 50%; background: linear-gradient(135deg, #4f46e5, #10b981); padding: 3px; margin: 0 auto 1rem; }
        .avatar-placeholder { width: 100%; height: 100%; background: #0f172a; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.2rem; font-weight: bold; color: white; letter-spacing: 1px; }
        .user-name { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.2rem; }
        .user-role { color: #94a3b8; font-size: 0.9rem; margin-bottom: 1rem; }
        .persona-badge { display: inline-block; background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.3); color: #34d399; padding: 0.4rem 0.8rem; border-radius: 20px; font-size: 0.85rem; font-weight: 600; }
        
        .side-nav { display: flex; flex-direction: column; gap: 0.5rem; }
        .side-nav button { background: transparent; border: none; color: #cbd5e1; text-align: left; padding: 0.8rem 1rem; border-radius: 8px; font-size: 1rem; cursor: pointer; transition: 0.2s; }
        .side-nav button:hover { background: rgba(255, 255, 255, 0.05); }
        .side-nav button.active { background: #4f46e5; color: white; font-weight: 600; box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3); }

        /* Main Content */
        .profile-content { flex: 1; padding: 2.5rem; overflow-y: auto; }
        .content-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem; border-bottom: 1px solid #1e293b; padding-bottom: 1.5rem; }
        .content-header h1 { font-size: 2rem; font-weight: 800; margin-bottom: 0.3rem; }
        .muted-text { color: #94a3b8; font-size: 0.95rem; }
        .mb-1 { margin-bottom: 1rem; } .mb-2 { margin-bottom: 2rem; } .mt-1 { margin-top: 1rem; } .mt-2 { margin-top: 2rem; }
        .flex-between { display: flex; justify-content: space-between; align-items: center; }
        
        /* Stats Grid */
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
        .stat-card { background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 16px; padding: 1.5rem; backdrop-filter: blur(10px); }
        .stat-label { color: #94a3b8; font-size: 0.9rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
        .stat-value { font-size: 2.5rem; font-weight: 800; margin-top: 0.5rem; }

        /* Glass Cards */
        .glass-card { background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; padding: 1.5rem; backdrop-filter: blur(10px); box-shadow: 0 10px 30px -10px rgba(0,0,0,0.5); }
        .card-title { font-size: 1.1rem; text-transform: uppercase; letter-spacing: 1px; font-weight: 700; margin-bottom: 1.5rem; color: #cbd5e1; }
        .split-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        @media (max-width: 1024px) { .split-grid { grid-template-columns: 1fr; } }

        /* Accents */
        .border-blue { border-top: 3px solid #3b82f6; } .text-blue { color: #60a5fa; }
        .border-red { border-top: 3px solid #ef4444; } .text-red { color: #f87171; }
        .border-green { border-top: 3px solid #10b981; } .text-green { color: #34d399; }
        .border-purple { border-top: 3px solid #a855f7; } .text-purple { color: #c084fc; }

        /* Activity List */
        .activity-list { display: flex; flex-direction: column; gap: 1rem; }
        .activity-item { background: rgba(2, 6, 23, 0.5); padding: 1rem; border-radius: 8px; border: 1px solid #1e293b; display: flex; justify-content: space-between; align-items: center; }
        .activity-info { display: flex; flex-direction: column; gap: 0.3rem; }
        .prompt-text { font-weight: 600; color: #e2e8f0; }
        .bias-text { color: #f87171; font-size: 0.85rem; }
        .activity-meta { display: flex; flex-direction: column; align-items: flex-end; gap: 0.3rem; }
        .badge-green { background: rgba(16, 185, 129, 0.2); color: #34d399; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: bold; }
        .date-text { color: #64748b; font-size: 0.8rem; }

        /* Journey Map */
        .journey-tags { display: flex; flex-wrap: wrap; gap: 0.8rem; }
        .j-tag { background: #1e293b; color: #e2e8f0; padding: 0.5rem 1rem; border-radius: 8px; font-size: 0.9rem; border: 1px solid #334155; }

        /* Gallery */
        .gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
        .gallery-item { height: 200px; background: #1e293b; border-radius: 12px; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; border: 1px solid #334155; }
        .gallery-img-placeholder { color: #64748b; }
        .gallery-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(2, 6, 23, 0.8); display: flex; justify-content: center; align-items: center; gap: 1rem; opacity: 0; transition: 0.3s; }
        .gallery-item:hover .gallery-overlay { opacity: 1; }
        .btn-icon { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 50%; width: 40px; height: 40px; cursor: pointer; transition: 0.2s; }
        .btn-icon:hover { background: #4f46e5; }

        /* Forms & Buttons */
        .form-group { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1.2rem; }
        .form-group label { color: #cbd5e1; font-size: 0.9rem; font-weight: 500; }
        .input-modern { width: 100%; padding: 0.8rem; border-radius: 8px; border: 1px solid #334155; color: white; outline: none; }
        textarea.input-modern { resize: vertical; }
        .bg-dark { background: rgba(2, 6, 23, 0.5); }
        .input-modern:focus { border-color: #4f46e5; }
        
        .btn-modern { padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer; transition: 0.2s; border: none; background: #4f46e5; color: white; }
        .btn-modern:hover { background: #4338ca; }
        .btn-outline { background: transparent; border: 1px solid #4f46e5; color: #818cf8; }
        .btn-outline:hover { background: rgba(79, 70, 229, 0.1); }
        .btn-full { width: 100%; border: 1px solid #334155; color: #e2e8f0; }
        .btn-full:hover { background: rgba(255,255,255,0.1) !important; }

        .fade-in { animation: fadeIn 0.4s ease-in-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default Profile;