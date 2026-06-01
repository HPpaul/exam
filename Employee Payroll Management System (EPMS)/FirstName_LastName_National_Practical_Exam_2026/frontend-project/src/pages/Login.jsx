import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login({ onLogin }) {
  const [f, setF] = useState({ username: '', password: '' });
  const [err, setErr] = useState('');
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', f);
      localStorage.setItem('token', data.token);
      onLogin();
      nav('/employees');
    } catch { setErr('Invalid credentials'); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-700 to-indigo-900 p-4">
      <form onSubmit={submit} className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-800">EPMS Login</h2>
        {err && <p className="bg-red-100 text-red-700 p-2 rounded mb-3">{err}</p>}
        <input className="w-full border p-3 rounded mb-3" placeholder="Username"
          value={f.username} onChange={e=>setF({...f,username:e.target.value})} required />
        <input type="password" className="w-full border p-3 rounded mb-4" placeholder="Password"
          value={f.password} onChange={e=>setF({...f,password:e.target.value})} required />
        <button className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded font-semibold">Login</button>
        <p className="text-center mt-4 text-sm">
          No account? <Link to="/register" className="text-blue-700 underline">Create one</Link>
        </p>
      </form>
    </div>
  );
}
