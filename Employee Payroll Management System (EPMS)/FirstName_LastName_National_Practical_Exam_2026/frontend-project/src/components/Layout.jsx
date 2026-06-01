import { NavLink } from 'react-router-dom';

export default function Layout({ children, onLogout }) {
  const link = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-blue-700 text-white' : 'text-blue-100 hover:bg-blue-600'}`;
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-800 shadow">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center py-3 gap-2">
          <h1 className="text-white text-xl font-bold">EPMS</h1>
          <div className="flex flex-wrap gap-1">
            <NavLink to="/employees" className={link}>Employee</NavLink>
            <NavLink to="/departments" className={link}>Department</NavLink>
            <NavLink to="/salaries" className={link}>Salary</NavLink>
            <NavLink to="/reports" className={link}>Reports</NavLink>
            <button onClick={onLogout} className="px-3 py-2 rounded-md text-sm font-medium bg-red-600 text-white hover:bg-red-700">
              Logout
            </button>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto p-4">{children}</main>
    </div>
  );
}
