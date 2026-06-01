import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Login() {
  const [u, setU] = useState('admin');
  const [p, setP] = useState('password');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { username: u, password: p });
      localStorage.setItem('token', data.token);
      nav('/customers');
    } catch (e) { setErr(e.response?.data?.message || 'Login failed'); }
  };

  const createAccount = async () => {
    try {
      await api.post('/auth/register', { username: u, password: p });
      // auto-login after successful registration
      const { data } = await api.post('/auth/login', { username: u, password: p });
      localStorage.setItem('token', data.token);
      nav('/customers');
    } catch (e) { setErr(e.response?.data?.message || 'Create account failed'); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-700 p-4">
      <form onSubmit={submit} className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">SRMS Login</h1>
        {err && <div className="bg-red-100 text-red-700 p-2 rounded mb-4">{err}</div>}
        <input className="w-full border p-2 rounded mb-3" placeholder="Username" value={u} onChange={e=>setU(e.target.value)} />
        <input type="password" className="w-full border p-2 rounded mb-4" placeholder="Password" value={p} onChange={e=>setP(e.target.value)} />
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Login</button>
        <button type="button" onClick={createAccount} className="w-full mt-3 bg-green-600 text-white py-2 rounded hover:bg-green-700">Create account</button>
        <p className="text-xs text-gray-500 mt-4 text-center">Default: admin / password</p>
      </form>
    </div>
  );
}
