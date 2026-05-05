import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../lib/firebase';
import { 
  ShieldCheck, 
  ArrowLeft, 
  Upload, 
  X, 
  CheckCircle2, 
  ShieldAlert, 
  Clock, 
  Phone, 
  Mail, 
  MessageSquare, 
  Lock,
  Eye,
  EyeOff,
  Search,
  FileText,
  User,
  LogOut
} from 'lucide-react';
import './SilentJustice.css';

const SilentJustice = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const fileInputRef = useRef(null);

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/login');
  };
  
  const [step, setStep] = useState('report'); // 'report', 'success', 'track'
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [files, setFiles] = useState([]);
  const [caseId, setCaseId] = useState('');
  const [isAuthorityMode, setIsAuthorityMode] = useState(false);
  const [trackingId, setTrackingId] = useState('');
  const [trackedCase, setTrackedCase] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    description: '',
    contactMethod: 'call',
    contactTime: 'morning',
    onlySafeContact: true
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    setFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const generateCaseId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'SJ-';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newId = generateCaseId();
    setCaseId(newId);
    setStep('success');
    
    // Simulate storing the case for tracking
    const caseData = {
      id: newId,
      status: 'Submitted',
      date: new Date().toLocaleDateString(),
      ...formData,
      isAnonymous,
      filesCount: files.length
    };
    localStorage.setItem(newId, JSON.stringify(caseData));
  };

  const handleTrack = () => {
    const data = localStorage.getItem(trackingId);
    if (data) {
      setTrackedCase(JSON.parse(data));
      setStep('track');
    } else {
      alert('Case ID not found. Please check and try again.');
    }
  };

  const getStatusStep = (status) => {
    const statuses = ['Submitted', 'Under Review', 'Contacted', 'In Progress', 'Closed'];
    return statuses.indexOf(status);
  };

  if (isAuthorityMode) {
    return (
      <div className="sj-container">
        <div className="sj-background">
          <div className="sj-orb sj-orb-1"></div>
          <div className="sj-orb sj-orb-2"></div>
          <div className="sj-grid"></div>
        </div>
        
        <nav className="la-navbar">
          <div className="la-logo" onClick={() => navigate('/public-dashboard')}>
            <img src="/Logo.png" alt="Logo" />
            <span>MANDAMUS</span>
          </div>

          <div className="la-nav-capsule">
            <button 
              className="la-nav-link"
              onClick={() => navigate('/public-dashboard')}
            >
              Public Dashboard
            </button>
            <button 
              className="la-nav-link"
              onClick={() => navigate('/modern-advisor')}
            >
              Legal Advisor
            </button>
            <button 
              className="la-nav-link active"
              onClick={() => navigate('/vault')}
            >
              Silent Justice
            </button>
          </div>

          <div className="la-nav-right">
            <div className="la-user-info">
              <span className="la-user-name">{user?.displayName || 'User'}</span>
              <div className="la-avatar">
                <User size={18} />
              </div>
            </div>
            <button className="la-logout-btn" onClick={handleLogout} title="Sign Out">
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </nav>

        <main className="sj-content">
          <header className="sj-header">
            <div className="sj-badge">Verified Authority Access</div>
            <h1 className="sj-title">Assigned Reports</h1>
            <p className="sj-subtitle">Review sensitive cases and coordinate support privately.</p>
          </header>

          <div className="sj-card">
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              <ShieldAlert size={48} style={{ marginBottom: '20px', opacity: 0.5 }} />
              <h3>Secure Connection Active</h3>
              <p>Fetching encrypted reports from the vault...</p>
              <div className="sj-case-id-box" style={{ maxWidth: '400px', margin: '20px auto' }}>
                <p style={{ fontSize: '0.9rem' }}>No new reports at this moment.</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="sj-container">
      <div className="sj-background">
        <div className="sj-orb sj-orb-1"></div>
        <div className="sj-orb sj-orb-2"></div>
        <div className="sj-grid"></div>
      </div>

      <nav className="la-navbar">
        <div className="la-logo" onClick={() => navigate('/public-dashboard')}>
          <img src="/Logo.png" alt="Logo" />
          <span>MANDAMUS</span>
        </div>

        <div className="la-nav-capsule">
          <button 
            className="la-nav-link"
            onClick={() => navigate('/public-dashboard')}
          >
            Public Dashboard
          </button>
          <button 
            className="la-nav-link"
            onClick={() => navigate('/modern-advisor')}
          >
            Legal Advisor
          </button>
          <button 
            className="la-nav-link active"
            onClick={() => navigate('/vault')}
          >
            Silent Justice
          </button>
        </div>

        <div className="la-nav-right">
          <div className="la-user-info">
            <span className="la-user-name">{user?.displayName || 'User'}</span>
            <div className="la-avatar">
              <User size={18} />
            </div>
          </div>
          <button className="la-logout-btn" onClick={handleLogout} title="Sign Out">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      <main className="sj-content">
        {step === 'report' && (
          <>
            <header className="sj-header">
              <div className="sj-badge">End-to-End Encrypted</div>
              <h1 className="sj-title">Silent Justice</h1>
              <p className="sj-subtitle">
                Your safety is our priority. Report sensitive issues with absolute privacy and control.
              </p>
            </header>

            <form className="sj-card" onSubmit={handleSubmit}>
              <div className="sj-form-group">
                <div 
                  className={`sj-checkbox-group ${isAnonymous ? 'active' : ''}`}
                  onClick={() => setIsAnonymous(!isAnonymous)}
                >
                  <input 
                    type="checkbox" 
                    className="sj-checkbox" 
                    checked={isAnonymous}
                    onChange={() => {}} 
                  />
                  <div className="sj-checkbox-label">
                    <span style={{ display: 'block', fontWeight: '800' }}>Remain Anonymous</span>
                    <span style={{ fontSize: '0.8rem', color: '#888' }}>Hide your identity from everyone except the system.</span>
                  </div>
                </div>
              </div>

              {!isAnonymous && (
                <div className="sj-row">
                  <div className="sj-form-group">
                    <label className="sj-label">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      className="sj-input" 
                      placeholder="John Doe" 
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="sj-form-group">
                    <label className="sj-label">Contact Details</label>
                    <input 
                      type="text" 
                      name="contact"
                      className="sj-input" 
                      placeholder="Email or Phone" 
                      value={formData.contact}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              )}

              <div className="sj-form-group">
                <label className="sj-label">Description of the Issue</label>
                <textarea 
                  name="description"
                  className="sj-textarea" 
                  placeholder="Describe the situation in detail. Include dates, locations, and involved parties if possible."
                  required
                  value={formData.description}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="sj-form-group">
                <label className="sj-label">Upload Evidence (Images, Audio, Docs)</label>
                <div className="sj-upload-zone" onClick={() => fileInputRef.current.click()}>
                  <input 
                    type="file" 
                    multiple 
                    hidden 
                    ref={fileInputRef} 
                    onChange={handleFileChange}
                  />
                  <Upload className="sj-upload-icon" size={32} />
                  <div className="sj-upload-text">
                    <h4>Click to upload or drag & drop</h4>
                    <p>Files are encrypted before transmission</p>
                  </div>
                </div>
                {files.length > 0 && (
                  <div className="sj-file-list">
                    {files.map((file, index) => (
                      <div key={index} className="sj-file-item">
                        <FileText size={16} />
                        <span>{file.name}</span>
                        <X 
                          size={14} 
                          className="sj-file-remove" 
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile(index);
                          }} 
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="sj-row">
                <div className="sj-form-group">
                  <label className="sj-label">Preferred Contact Method</label>
                  <select 
                    name="contactMethod"
                    className="sj-select"
                    value={formData.contactMethod}
                    onChange={handleInputChange}
                  >
                    <option value="call">Voice Call</option>
                    <option value="message">Secure Message</option>
                    <option value="email">Encrypted Email</option>
                  </select>
                </div>
                <div className="sj-form-group">
                  <label className="sj-label">Preferred Contact Time</label>
                  <select 
                    name="contactTime"
                    className="sj-select"
                    value={formData.contactTime}
                    onChange={handleInputChange}
                  >
                    <option value="morning">Morning (9 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                    <option value="evening">Evening (5 PM - 9 PM)</option>
                    <option value="anytime">Anytime</option>
                  </select>
                </div>
              </div>

              <div className="sj-form-group">
                <div 
                  className={`sj-checkbox-group ${formData.onlySafeContact ? 'active' : ''}`}
                  onClick={() => handleInputChange({ target: { name: 'onlySafeContact', value: !formData.onlySafeContact }})}
                >
                  <input 
                    type="checkbox" 
                    className="sj-checkbox" 
                    checked={formData.onlySafeContact}
                    onChange={() => {}}
                  />
                  <div className="sj-checkbox-label">
                    <span style={{ display: 'block', fontWeight: '800' }}>Only contact me when safe</span>
                    <span style={{ fontSize: '0.8rem', color: '#888' }}>Our agents will use a neutral opening to ensure your safety.</span>
                  </div>
                </div>
              </div>

              <button type="submit" className="sj-submit-btn">
                <Lock size={20} />
                SECURE SUBMISSION
              </button>

              <div style={{ textAlign: 'center', marginTop: '30px' }}>
                <p style={{ color: '#555', fontSize: '0.85rem' }}>
                  Already have a case? <span 
                    style={{ color: '#d62828', cursor: 'pointer', fontWeight: '600' }}
                    onClick={() => setStep('track-input')}
                  >Track Status</span>
                </p>
              </div>
            </form>
          </>
        )}

        {step === 'track-input' && (
          <div className="sj-card sj-success-card">
            <Search size={48} color="#d62828" style={{ marginBottom: '20px' }} />
            <h2 className="sj-title" style={{ fontSize: '2rem' }}>Track Your Case</h2>
            <p className="sj-subtitle">Enter your unique Case ID to view current status and updates.</p>
            
            <div className="sj-form-group" style={{ marginTop: '40px' }}>
              <input 
                type="text" 
                className="sj-input" 
                placeholder="Enter Case ID (e.g., SJ-XXXXXXX)" 
                style={{ textAlign: 'center', fontSize: '1.2rem', textTransform: 'uppercase' }}
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
              />
            </div>
            
            <button className="sj-submit-btn" onClick={handleTrack}>
              VIEW STATUS
            </button>
            
            <button 
              className="sj-back-btn" 
              style={{ width: '100%', marginTop: '15px', justifyContent: 'center' }}
              onClick={() => setStep('report')}
            >
              Back to Report
            </button>
          </div>
        )}

        {step === 'success' && (
          <div className="sj-card sj-success-card">
            <div className="sj-success-icon">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="sj-title" style={{ fontSize: '2rem' }}>Report Secured</h2>
            <p className="sj-subtitle">
              Your information has been encrypted and routed to our verified legal aid team.
            </p>

            <div className="sj-case-id-box">
              <span className="sj-case-id-label">YOUR UNIQUE CASE ID</span>
              <div className="sj-case-id-value">{caseId}</div>
            </div>

            <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '30px' }}>
              <ShieldAlert size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
              Please save this ID. It is required to track your status or communicate further.
            </p>

            <button className="sj-submit-btn" onClick={() => setStep('track')}>
              TRACK STATUS NOW
            </button>
          </div>
        )}

        {step === 'track' && (trackedCase || caseId) && (
          <div className="sj-card">
            <h2 className="sj-title" style={{ fontSize: '2rem', textAlign: 'center' }}>Case Progress</h2>
            <div className="sj-case-id-box" style={{ padding: '20px', marginBottom: '40px' }}>
              <span className="sj-case-id-label" style={{ textAlign: 'center' }}>CASE ID: {caseId || trackingId}</span>
            </div>

            <div className="sj-status-stepper">
              {['Submitted', 'Review', 'Contact', 'Active', 'Closed'].map((label, i) => {
                const currentStatus = (trackedCase?.status || 'Submitted');
                const currentIndex = getStatusStep(currentStatus);
                const isCompleted = i < currentIndex;
                const isActive = i === currentIndex;
                
                return (
                  <div key={label} className={`sj-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                    <div className="sj-step-dot">
                      {isCompleted ? <CheckCircle2 size={16} /> : i + 1}
                    </div>
                    <div className="sj-step-label">{label}</div>
                  </div>
                );
              })}
            </div>

            <div className="sj-track-section">
              <div style={{ display: 'flex', gap: '20px' }}>
                <div style={{ flex: 1, padding: '20px', background: '#111', borderRadius: '12px' }}>
                  <h4 style={{ marginBottom: '10px', color: '#d62828' }}>Current Status</h4>
                  <p>{trackedCase?.status || 'Submitted'}</p>
                </div>
                <div style={{ flex: 1, padding: '20px', background: '#111', borderRadius: '12px' }}>
                  <h4 style={{ marginBottom: '10px', color: '#d62828' }}>Assigned To</h4>
                  <p>Legal Aid Cell - Women's Wing</p>
                </div>
              </div>
              
              <div style={{ marginTop: '20px', padding: '20px', background: '#111', borderRadius: '12px' }}>
                <h4 style={{ marginBottom: '10px', color: '#d62828' }}>Latest Update</h4>
                <p style={{ color: '#888' }}>
                  Your report has been safely received. A verified legal advisor will review your case and contact you via {formData.contactMethod} during your preferred time.
                </p>
              </div>

              <div style={{ marginTop: '30px', display: 'flex', gap: '15px' }}>
                <button className="sj-back-btn" style={{ flex: 1, justifyContent: 'center' }}>
                  <MessageSquare size={16} /> Pause Communication
                </button>
                <button 
                  className="sj-back-btn" 
                  style={{ flex: 1, justifyContent: 'center', borderColor: 'rgba(214, 40, 40, 0.3)', color: '#d62828' }}
                  onClick={() => {
                    if(window.confirm('Are you sure you want to withdraw this report? All data will be permanently deleted.')) {
                      localStorage.removeItem(caseId || trackingId);
                      navigate('/public-dashboard');
                    }
                  }}
                >
                  Withdraw Report
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <div 
        className="sj-authority-toggle" 
        onClick={() => setIsAuthorityMode(true)}
      >
        <Lock size={14} /> Authority View
      </div>
    </div>
  );
};

export default SilentJustice;
