import { useEffect, useState } from 'react';
import api from '../api';

const empty = { employeeNumber:'', grossSalary:'', totalDeduction:'', monthOfPayment:'' };

export default function Salaries() {
  const [f, setF] = useState(empty);
  const [list, setList] = useState([]);
  const [emps, setEmps] = useState([]);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState('');

  const load = async () => {
    setList((await api.get('/salaries')).data);
    setEmps((await api.get('/employees')).data);
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editId) { await api.put(`/salaries/${editId}`, f); setMsg('Salary updated'); }
      else { await api.post('/salaries', f); setMsg('Salary added'); }
      setF(empty); setEditId(null); load();
    } catch (er) { setMsg(er.response?.data?.error || 'Error'); }
  };
  const edit = (s) => { setEditId(s.salaryId); setF({ employeeNumber:s.employeeNumber, grossSalary:s.grossSalary, totalDeduction:s.totalDeduction, monthOfPayment:s.monthOfPayment }); };
  const del = async (id) => { if(!confirm('Delete this salary?')) return; await api.delete(`/salaries/${id}`); load(); };
  const ch = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const net = (Number(f.grossSalary||0) - Number(f.totalDeduction||0)).toFixed(2);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4 text-blue-800">{editId ? 'Edit' : 'Add'} Salary</h2>
        {msg && <p className="bg-blue-50 text-blue-700 p-2 rounded mb-3">{msg}</p>}
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <select className="border p-2 rounded" value={f.employeeNumber} onChange={ch('employeeNumber')} required>
            <option value="">Select Employee</option>
            {emps.map(e => <option key={e.employeeNumber} value={e.employeeNumber}>{e.employeeNumber} - {e.firstName} {e.lastName}</option>)}
          </select>
          <input className="border p-2 rounded" placeholder="Month of Payment (e.g. June 2026)" value={f.monthOfPayment} onChange={ch('monthOfPayment')} required />
          <input type="number" step="0.01" className="border p-2 rounded" placeholder="Gross Salary" value={f.grossSalary} onChange={ch('grossSalary')} required />
          <input type="number" step="0.01" className="border p-2 rounded" placeholder="Total Deduction" value={f.totalDeduction} onChange={ch('totalDeduction')} required />
          <div className="md:col-span-2 bg-gray-100 p-2 rounded">Net Salary: <strong>{net}</strong></div>
          <button className="md:col-span-2 bg-blue-700 hover:bg-blue-800 text-white py-2 rounded font-semibold">
            {editId ? 'Update Salary' : 'Save Salary'}
          </button>
          {editId && <button type="button" onClick={()=>{setEditId(null);setF(empty);}} className="md:col-span-2 bg-gray-400 text-white py-2 rounded">Cancel Edit</button>}
        </form>
      </div>

      <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
        <h3 className="text-xl font-bold mb-3">Salaries</h3>
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100"><tr>
            <th className="p-2 text-left">Employee</th><th className="p-2 text-left">Month</th>
            <th className="p-2 text-right">Gross</th><th className="p-2 text-right">Deduction</th>
            <th className="p-2 text-right">Net</th><th className="p-2">Actions</th>
          </tr></thead>
          <tbody>
            {list.map(s => (
              <tr key={s.salaryId} className="border-t">
                <td className="p-2">{s.firstName} {s.lastName}</td>
                <td className="p-2">{s.monthOfPayment}</td>
                <td className="p-2 text-right">{s.grossSalary}</td>
                <td className="p-2 text-right">{s.totalDeduction}</td>
                <td className="p-2 text-right font-semibold">{s.netSalary}</td>
                <td className="p-2 text-center space-x-2">
                  <button onClick={()=>edit(s)} className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-xs">Edit</button>
                  <button onClick={()=>del(s.salaryId)} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
