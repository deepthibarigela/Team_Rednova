import { createContext, useState, useEffect } from 'react';

export const DonorsContext = createContext();

const initialDonors = [
  { id: 1, name: 'John Doe', bloodGroup: 'O+', location: 'New York', phone: '123-456-7890', status: 'verified', lastDonated: '2025-01-01' },
  { id: 2, name: 'Jane Smith', bloodGroup: 'A-', location: 'Los Angeles', phone: '098-765-4321', status: 'pending', lastDonated: '' },
  { id: 3, name: 'Mike Johnson', bloodGroup: 'B+', location: 'New York', phone: '555-123-4567', status: 'verified', lastDonated: '2024-11-15' },
];

export const DonorsProvider = ({ children }) => {
  const [donors, setDonors] = useState(() => {
    const saved = localStorage.getItem('donors');
    return saved ? JSON.parse(saved) : initialDonors;
  });
  
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('isAdmin') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('donors', JSON.stringify(donors));
  }, [donors]);

  useEffect(() => {
    localStorage.setItem('isAdmin', isAdmin);
  }, [isAdmin]);

  const registerDonor = (donor) => {
    const newDonor = { ...donor, id: Date.now(), status: 'pending' };
    setDonors([...donors, newDonor]);
  };

  const approveDonor = (id) => {
    setDonors(donors.map(d => d.id === id ? { ...d, status: 'verified' } : d));
  };
  
  const rejectDonor = (id) => {
    setDonors(donors.filter(d => d.id !== id));
  };

  return (
    <DonorsContext.Provider value={{ donors, registerDonor, approveDonor, rejectDonor, isAdmin, setIsAdmin }}>
      {children}
    </DonorsContext.Provider>
  );
};
