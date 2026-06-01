import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const [f, setF] = useState({ username: '', password: '' });
  const [msg, setMsg] = useState('');
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', f);
      setMsg('Account created! Redirecting...');
      setTimeout(() => nav('/login'), 1200);
    } catch (e) { setMsg(e.response?.data?.error || 'Error'); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-600 to-teal-800 p-4">
      <form onSubmit={submit} className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-green-700">Create Account</h2>
        {msg && <p className="bg-green-100 text-green-700 p-2 rounded mb-3">{msg}</p>}
        <input className="w-full border p-3 rounded mb-3" placeholder="Username"
          value={f.username} onChange={e=>setF({...f,username:e.target.value})} required />
        <input type="password" className="w-full border p-3 rounded mb-4" placeholder="Password"
          value={f.password} onChange={e=>setF({...f,password:e.target.value})} required />
        <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded font-semibold">Register</button>
        <p className="text-center mt-4 text-sm">
          Have an account? <Link to="/login" className="text-green-700 underline">Login</Link>
        </p>
      </form>
    </div>
  );
}
