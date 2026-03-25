import { useState, useContext } from 'react';
import { DonorsContext } from '../context/DonorsContext';
import { Shield, Check, X, ShieldAlert, User, Activity } from 'lucide-react';
import './Admin.css';

const Admin = () => {
  const { donors, approveDonor, rejectDonor, isAdmin, setIsAdmin } = useContext(DonorsContext);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') { // Simple mock authentication
      setIsAdmin(true);
      setError('');
    } else {
      setError('Invalid admin credentials.');
    }
  };

  if (!isAdmin) {
    return (
      <div className="page-wrapper container admin-login-wrapper">
        <div className="glass-panel admin-card animate-fade-in">
          <div className="admin-icon-wrapper">
            <ShieldAlert size={40} className="text-secondary" />
          </div>
          <h2 className="text-center" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Admin Portal</h2>
          <p className="text-center text-muted" style={{ marginBottom: '2rem' }}>Authenticate to manage donors</p>
          
          <form onSubmit={handleLogin} className="admin-form">
            <div className="form-group">
              <label className="form-label">Admin Password</label>
              <input 
                type="password" 
                className="input-field" 
                placeholder="Enter password (hint: admin123)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p className="text-error" style={{ color: 'var(--error)', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</p>}
            <button type="submit" className="btn btn-primary w-100" style={{ width: '100%' }}>
              Login to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pendingDonors = donors.filter(d => d.status === 'pending');
  const verifiedDonors = donors.filter(d => d.status === 'verified');

  return (
    <div className="page-wrapper container admin-dashboard animate-fade-in">
      <div className="admin-header glass-panel">
        <div>
          <h1 className="hero-title" style={{ fontSize: '2.5rem' }}>Dashboard</h1>
          <p className="hero-subtitle mb-0">Manage and verify blood donors below.</p>
        </div>
        <div className="admin-stats">
          <div className="stat-box">
            <Activity className="text-warning" size={24} />
            <div>
              <h3>{pendingDonors.length}</h3>
              <span>Pending</span>
            </div>
          </div>
          <div className="stat-box">
            <Shield className="text-success" size={24} />
            <div>
              <h3>{verifiedDonors.length}</h3>
              <span>Verified</span>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <section className="dashboard-section">
          <h2>Pending Approvals</h2>
          <div className="donor-list">
            {pendingDonors.length > 0 ? pendingDonors.map(donor => (
              <div key={donor.id} className="glass-panel admin-donor-card">
                <div className="admin-donor-info">
                  <div className="admin-avatar">
                    <User size={24} />
                  </div>
                  <div>
                    <h4>{donor.name} <span className="admin-blood-group">{donor.bloodGroup}</span></h4>
                    <p className="text-muted text-small">{donor.location} • {donor.phone}</p>
                  </div>
                </div>
                <div className="admin-actions">
                  <button onClick={() => approveDonor(donor.id)} className="btn btn-success action-circle" title="Approve">
                    <Check size={18} />
                  </button>
                  <button onClick={() => rejectDonor(donor.id)} className="btn btn-danger action-circle" title="Reject">
                    <X size={18} />
                  </button>
                </div>
              </div>
            )) : (
              <div className="glass-panel empty-state">No pending requests.</div>
            )}
          </div>
        </section>

        <section className="dashboard-section">
          <h2>Verified Donors</h2>
          <div className="donor-list">
            {verifiedDonors.length > 0 ? verifiedDonors.map(donor => (
              <div key={donor.id} className="glass-panel admin-donor-card">
                <div className="admin-donor-info">
                  <div className="admin-avatar verified">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h4>{donor.name} <span className="admin-blood-group">{donor.bloodGroup}</span></h4>
                    <p className="text-muted text-small">{donor.location} • {donor.phone}</p>
                  </div>
                </div>
                <div className="admin-actions">
                  <button onClick={() => rejectDonor(donor.id)} className="btn btn-danger action-circle" title="Remove">
                    <X size={18} />
                  </button>
                </div>
              </div>
            )) : (
              <div className="glass-panel empty-state">No verified donors.</div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Admin;
