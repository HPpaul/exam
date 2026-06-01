import { useState } from 'react';
import api from '../api/axios';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const [f, setF] = useState({ username: '', password: '' });
  const [msg, setMsg] = useState('');
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', f);
      setMsg('Account created. Redirecting…');
      setTimeout(()=>nav('/'), 1000);
    } catch (er) { setMsg(er.response?.data?.error || 'Error'); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={submit} className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-center text-indigo-700">Create Account</h1>
        {msg && <p className="text-sm text-indigo-700">{msg}</p>}
        <input className="w-full border rounded p-2" placeholder="Username"
               value={f.username} onChange={e=>setF({...f, username:e.target.value})} required/>
        <input type="password" className="w-full border rounded p-2" placeholder="Password"
               value={f.password} onChange={e=>setF({...f, password:e.target.value})} required/>
        <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Register</button>
        <p className="text-center text-sm"><Link to="/" className="text-indigo-600">Back to login</Link></p>
      </form>
    </div>
  );
}
