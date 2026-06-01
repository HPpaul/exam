import { useEffect, useState } from 'react';
import api from '../api';

export default function Departments() {
  const [f, setF] = useState({ departmentCode:'', departmentName:'' });
  const [list, setList] = useState([]);
  const [msg, setMsg] = useState('');
  const load = async () => setList((await api.get('/departments')).data);
  useEffect(() => { load(); }, []);
  const submit = async (e) => {
    e.preventDefault();
    try { await api.post('/departments', f); setMsg('Department added'); setF({ departmentCode:'', departmentName:'' }); load(); }
    catch (er) { setMsg(er.response?.data?.error || 'Error'); }
  };
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4 text-blue-800">Add Department</h2>
        {msg && <p className="bg-blue-50 text-blue-700 p-2 rounded mb-3">{msg}</p>}
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="border p-2 rounded" placeholder="Department Code" value={f.departmentCode}
            onChange={e=>setF({...f,departmentCode:e.target.value})} required />
          <input className="border p-2 rounded" placeholder="Department Name" value={f.departmentName}
            onChange={e=>setF({...f,departmentName:e.target.value})} required />
          <button className="md:col-span-2 bg-blue-700 hover:bg-blue-800 text-white py-2 rounded font-semibold">Save Department</button>
        </form>
      </div>
      <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
        <h3 className="text-xl font-bold mb-3">Departments</h3>
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100"><tr><th className="p-2 text-left">Code</th><th className="p-2 text-left">Name</th></tr></thead>
          <tbody>
            {list.map(d => <tr key={d.departmentCode} className="border-t">
              <td className="p-2">{d.departmentCode}</td><td className="p-2">{d.departmentName}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}
