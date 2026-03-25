import { useState, useContext } from 'react';
import { DonorsContext } from '../context/DonorsContext';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Droplets, MapPin, Phone } from 'lucide-react';
import './Register.css';

const Register = () => {
  const { registerDonor } = useContext(DonorsContext);
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: '',
    location: '',
    phone: '',
    lastDonated: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    registerDonor(formData);
    setSuccess(true);
    setTimeout(() => {
      navigate('/search');
    }, 2000);
  };

  return (
    <div className="page-wrapper container register-page">
      <div className="glass-panel register-card animate-fade-in">
        <h2 className="hero-title text-center" style={{ fontSize: '2.5rem' }}>Join the Registry</h2>
        <p className="hero-subtitle text-center" style={{ marginBottom: '2rem' }}>Every drop counts. Register today to save a life tomorrow.</p>

        {success ? (
          <div className="success-message glass-panel">
            <h3 className="text-success">Registration Successful!</h3>
            <p>Your profile has been submitted and is pending admin verification.</p>
            <p>Redirecting to donors list...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="register-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-with-icon">
                <UserPlus size={20} className="input-icon" />
                <input 
                  type="text" 
                  name="name" 
                  className="input-field" 
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="grid grid-cols-2">
              <div className="form-group">
                <label className="form-label">Blood Group</label>
                <div className="input-with-icon">
                  <Droplets size={20} className="input-icon text-primary" />
                  <select 
                    name="bloodGroup" 
                    className="input-field" 
                    value={formData.bloodGroup}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Location (City)</label>
                <div className="input-with-icon">
                  <MapPin size={20} className="input-icon text-secondary" />
                  <input 
                    type="text" 
                    name="location" 
                    className="input-field" 
                    placeholder="e.g. New York, NY"
                    value={formData.location}
                    onChange={handleChange}
                    required 
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <div className="input-with-icon">
                <Phone size={20} className="input-icon" />
                <input 
                  type="tel" 
                  name="phone" 
                  className="input-field" 
                  placeholder="e.g. 555-123-4567"
                  value={formData.phone}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="form-group mb-4">
              <label className="form-label">Last Donated (Optional)</label>
              <input 
                type="date" 
                name="lastDonated" 
                className="input-field" 
                value={formData.lastDonated}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary w-100" style={{ width: '100%', padding: '1rem' }}>
              Register Profile
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Register;
