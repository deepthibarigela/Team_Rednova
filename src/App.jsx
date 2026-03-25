import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Register from './pages/Register';
import Search from './pages/Search';
import Admin from './pages/Admin';
import { DonorsProvider } from './context/DonorsContext';

function App() {
  return (
    <DonorsProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/search" element={<Search />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Router>
    </DonorsProvider>
  );
}

export default App;
