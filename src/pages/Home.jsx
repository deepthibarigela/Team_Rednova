import { Link } from 'react-router-dom';
import { Heart, Search, Users, ShieldCheck, Activity } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="page-wrapper">
      <main className="container home-main">
        <section className="hero">
          <div className="hero-content animate-fade-in">
            <h1 className="hero-title">
              Be a Hero. <br />
              <span className="text-primary">Donate Blood.</span>
            </h1>
            <p className="hero-subtitle">
              LifeDrop connects blood donors with recipients in real-time. Join our registry today and save lives when emergency strikes. Fast, secure, and reliable.
            </p>
            <div className="hero-cta">
              <Link to="/register" className="btn btn-primary btn-large">
                <Heart size={20} />
                Register as Donor
              </Link>
              <Link to="/search" className="btn btn-outline btn-large">
                <Search size={20} />
                Find Blood
              </Link>
            </div>
          </div>
          <div className="hero-visual animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="glass-panel stats-card">
              <Activity size={48} className="text-primary mb-4" />
              <h3>Real-time Tracking</h3>
              <p>Instant alerts & location-based searching</p>
            </div>
          </div>
        </section>

        <section className="features grid grid-cols-3">
          <div className="glass-panel feature-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="icon-wrapper">
              <Users size={32} className="text-secondary" />
            </div>
            <h3>Community Driven</h3>
            <p>A fast-growing network of verified and ready donors across multiple cities.</p>
          </div>
          
          <div className="glass-panel feature-card animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="icon-wrapper">
              <Search size={32} className="text-primary" />
            </div>
            <h3>Advanced Search</h3>
            <p>Filter by blood group and location to find exactly what you need quickly.</p>
          </div>
          
          <div className="glass-panel feature-card animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="icon-wrapper">
              <ShieldCheck size={32} className="text-success" />
            </div>
            <h3>Verified Profiles</h3>
            <p>Our admin team authenticates user profiles to ensure safety and reliability.</p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
