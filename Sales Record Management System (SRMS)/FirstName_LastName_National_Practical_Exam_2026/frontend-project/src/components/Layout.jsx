import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Layout() {
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const logout = () => { localStorage.removeItem('token'); nav('/login'); };

  const link = ({ isActive }) =>
    `block px-4 py-2 rounded hover:bg-blue-700 ${isActive ? 'bg-blue-700' : ''}`;

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold">SRMS</h1>
          <button className="md:hidden" onClick={() => setOpen(!open)}>☰</button>
          <nav className={`${open ? 'block' : 'hidden'} md:flex md:items-center md:gap-2 absolute md:static top-14 left-0 right-0 bg-blue-600 md:bg-transparent p-4 md:p-0 z-10`}>
            <NavLink to="/customers" className={link}>Customers</NavLink>
            <NavLink to="/products" className={link}>Products</NavLink>
            <NavLink to="/sales" className={link}>Sales</NavLink>
            <NavLink to="/reports" className={link}>Reports</NavLink>
            <button onClick={logout} className="block px-4 py-2 rounded hover:bg-red-700 bg-red-600 mt-2 md:mt-0">Logout</button>
          </nav>
        </div>
      </header>
      <main className="max-w-7xl mx-auto p-4"><Outlet /></main>
    </div>
  );
}
