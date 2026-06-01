import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Navbar from './components/Navbar.jsx';
import Supplier from './pages/Supplier.jsx';
import Shipment from './pages/Shipment.jsx';
import Delivery from './pages/Delivery.jsx';
import Reports from './pages/Reports.jsx';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = localStorage.getItem('user');
    if (u) setUser(JSON.parse(u));
  }, []);

  const handleLogin = (u) => { localStorage.setItem('user', JSON.stringify(u)); setUser(u); };
  const handleLogout = () => { localStorage.removeItem('user'); setUser(null); };

  if (!user) {
    return (
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Login onLogin={handleLogin} />} />
      </Routes>
    );
  }

  return (
    <>
      <Navbar onLogout={handleLogout} user={user} />
      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Navigate to="/supplier" />} />
          <Route path="/supplier" element={<Supplier />} />
          <Route path="/shipment" element={<Shipment />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </main>
    </>
  );
}
