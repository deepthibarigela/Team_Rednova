import { useContext, useState } from 'react';
import { DonorsContext } from '../context/DonorsContext';
import { Search as SearchIcon, MapPin, Droplets, Phone, Calendar, BadgeCheck, Clock } from 'lucide-react';
import './Search.css';

const Search = () => {
  const { donors } = useContext(DonorsContext);
  const [bloodGroupFilter, setBloodGroupFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  // Only show verified donors to normal users
  const verifiedDonors = donors.filter(d => d.status === 'verified');
  
  const filteredDonors = verifiedDonors.filter(donor => {
    return (
      (bloodGroupFilter === '' || donor.bloodGroup === bloodGroupFilter) &&
      (locationFilter === '' || donor.location.toLowerCase().includes(locationFilter.toLowerCase()))
    );
  });

  return (
    <div className="page-wrapper container search-page animate-fade-in">
      <div className="search-header">
        <h1 className="hero-title" style={{ fontSize: '3rem' }}>Find a Donor</h1>
        <p className="hero-subtitle">Search our database of verified blood donors ready to help.</p>

        <div className="search-filters glass-panel">
          <div className="filter-group">
            <Droplets size={20} className="filter-icon text-primary" />
            <select 
              className="input-field" 
              value={bloodGroupFilter} 
              onChange={(e) => setBloodGroupFilter(e.target.value)}
            >
              <option value="">All Blood Groups</option>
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

          <div className="filter-group">
            <MapPin size={20} className="filter-icon text-secondary" />
            <input 
              type="text" 
              placeholder="Search by city..." 
              className="input-field"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            />
          </div>

          <button className="btn btn-primary search-btn">
            <SearchIcon size={20} />
            Search
          </button>
        </div>
      </div>

      <div className="donor-grid grid grid-cols-3 mt-4">
        {filteredDonors.length > 0 ? (
          filteredDonors.map(donor => (
            <div key={donor.id} className="donor-card glass-panel">
              <div className="donor-card-header">
                <div>
                  <h3 className="donor-name">{donor.name}</h3>
                  <div className="badge badge-success">
                    <BadgeCheck size={14} style={{ marginRight: '4px' }} /> Verified
                  </div>
                </div>
                <div className="blood-group-badge">
                  {donor.bloodGroup}
                </div>
              </div>
              
              <div className="card-body">
                <div className="info-row">
                  <MapPin size={16} className="text-muted" />
                  <span>{donor.location}</span>
                </div>
                <div className="info-row">
                  <Phone size={16} className="text-muted" />
                  <span>{donor.phone}</span>
                </div>
                {donor.lastDonated && (
                  <div className="info-row">
                    <Calendar size={16} className="text-muted" />
                    <span>Last Donated: {donor.lastDonated}</span>
                  </div>
                )}
              </div>
              
              <button className="btn btn-outline w-100 action-btn">
                Contact Donor
              </button>
            </div>
          ))
        ) : (
          <div className="no-results glass-panel">
            <Clock size={48} className="text-muted" style={{ marginBottom: '1rem' }} />
            <h3>No donors found</h3>
            <p>Try adjusting your search filters to find available donors.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
