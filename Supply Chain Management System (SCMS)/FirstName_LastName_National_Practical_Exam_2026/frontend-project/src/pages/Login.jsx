import { useState } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [f, setF] = useState({ username: '', password: '' });
  const [err, setErr] = useState('');
  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const { data } = await api.post('/auth/login', f);
      onLogin(data.user);
    } catch { setErr('Invalid username or password'); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={submit} className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-center text-indigo-700">SCMS Login</h1>
        {err && <p className="text-red-600 text-sm">{err}</p>}
        <input className="w-full border rounded p-2" placeholder="Username"
               value={f.username} onChange={e=>setF({...f, username:e.target.value})} required/>
        <input type="password" className="w-full border rounded p-2" placeholder="Password"
               value={f.password} onChange={e=>setF({...f, password:e.target.value})} required/>
        <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Login</button>
        <p className="text-center text-sm">No account? <Link to="/register" className="text-indigo-600">Create one</Link></p>
        <p className="text-xs text-slate-500 text-center">Default: admin / admin123</p>
      </form>
    </div>
  );
}
