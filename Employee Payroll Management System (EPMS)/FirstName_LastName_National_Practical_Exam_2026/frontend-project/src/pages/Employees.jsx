import { useEffect, useState } from 'react';
import api from '../api';

const empty = { employeeNumber:'', firstName:'', lastName:'', address:'', position:'', telephone:'', gender:'Male', hiredDate:'', departmentCode:'' };

export default function Employees() {
  const [f, setF] = useState(empty);
  const [list, setList] = useState([]);
  const [deps, setDeps] = useState([]);
  const [msg, setMsg] = useState('');
  const load = async () => {
    setList((await api.get('/employees')).data);
    setDeps((await api.get('/departments')).data);
  };
  useEffect(() => { load(); }, []);
  const submit = async (e) => {
    e.preventDefault();
    try { await api.post('/employees', f); setMsg('Employee added'); setF(empty); load(); }
    catch (er) { setMsg(er.response?.data?.error || 'Error'); }
  };
  const ch = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4 text-blue-800">Add Employee</h2>
        {msg && <p className="bg-blue-50 text-blue-700 p-2 rounded mb-3">{msg}</p>}
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="border p-2 rounded" placeholder="Employee Number" value={f.employeeNumber} onChange={ch('employeeNumber')} required />
          <input className="border p-2 rounded" placeholder="First Name" value={f.firstName} onChange={ch('firstName')} required />
          <input className="border p-2 rounded" placeholder="Last Name" value={f.lastName} onChange={ch('lastName')} required />
          <input className="border p-2 rounded" placeholder="Address" value={f.address} onChange={ch('address')} />
          <input className="border p-2 rounded" placeholder="Position" value={f.position} onChange={ch('position')} />
          <input className="border p-2 rounded" placeholder="Telephone" value={f.telephone} onChange={ch('telephone')} />
          <select className="border p-2 rounded" value={f.gender} onChange={ch('gender')}>
            <option>Male</option><option>Female</option>
          </select>
          <input type="date" className="border p-2 rounded" value={f.hiredDate} onChange={ch('hiredDate')} required />
          <select className="border p-2 rounded md:col-span-2" value={f.departmentCode} onChange={ch('departmentCode')} required>
            <option value="">Select Department</option>
            {deps.map(d => <option key={d.departmentCode} value={d.departmentCode}>{d.departmentName}</option>)}
          </select>
          <button className="md:col-span-2 bg-blue-700 hover:bg-blue-800 text-white py-2 rounded font-semibold">Save Employee</button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
        <h3 className="text-xl font-bold mb-3">Employees</h3>
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100"><tr>
            <th className="p-2 text-left">#</th><th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Position</th><th className="p-2 text-left">Dept</th>
            <th className="p-2 text-left">Hired</th>
          </tr></thead>
          <tbody>
            {list.map(e => (
              <tr key={e.employeeNumber} className="border-t">
                <td className="p-2">{e.employeeNumber}</td>
                <td className="p-2">{e.firstName} {e.lastName}</td>
                <td className="p-2">{e.position}</td>
                <td className="p-2">{e.departmentCode}</td>
                <td className="p-2">{e.hiredDate?.slice(0,10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
