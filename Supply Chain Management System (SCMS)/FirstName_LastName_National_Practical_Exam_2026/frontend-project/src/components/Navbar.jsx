import { NavLink } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar({ onLogout, user }) {
  const [open, setOpen] = useState(false);
  const link = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-indigo-700 text-white' : 'text-indigo-100 hover:bg-indigo-500'}`;

  return (
    <nav className="bg-indigo-600 text-white shadow">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
        <div className="font-bold tracking-wide">SCMS</div>
        <button className="md:hidden" onClick={() => setOpen(!open)}>☰</button>
        <div className={`${open ? 'block' : 'hidden'} md:flex md:items-center gap-2 absolute md:static top-14 left-0 right-0 bg-indigo-600 md:bg-transparent p-4 md:p-0`}>
          <NavLink to="/supplier" className={link}>Supplier</NavLink>
          <NavLink to="/shipment" className={link}>Shipment</NavLink>
          <NavLink to="/delivery" className={link}>Delivery</NavLink>
          <NavLink to="/reports"  className={link}>Reports</NavLink>
          <span className="text-xs ml-2 hidden md:inline">({user?.username})</span>
          <button onClick={onLogout} className="ml-2 bg-red-500 hover:bg-red-600 px-3 py-2 rounded-md text-sm">Logout</button>
        </div>
      </div>
    </nav>
  );
}
