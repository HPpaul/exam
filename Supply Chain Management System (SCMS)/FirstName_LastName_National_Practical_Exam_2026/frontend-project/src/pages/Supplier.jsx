import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Supplier() {
  const init = { supplierCode:'', supplierName:'', telephone:'', address:'', email:'' };
  const [f, setF] = useState(init);
  const [rows, setRows] = useState([]);
  const load = async () => setRows((await api.get('/suppliers')).data);
  useEffect(() => { load(); }, []);
  const submit = async (e) => {
    e.preventDefault();
    try { await api.post('/suppliers', f); setF(init); load(); }
    catch (er) { alert(er.response?.data?.error || 'Error'); }
  };
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-indigo-700">Supplier</h1>
      <form onSubmit={submit} className="bg-white rounded-xl shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
        {Object.keys(init).map(k => (
          <input key={k} required={k!=='telephone'&&k!=='address'&&k!=='email'} className="border rounded p-2" placeholder={k}
            value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} />
        ))}
        <button className="md:col-span-2 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Add Supplier</button>
      </form>
      <Table rows={rows} cols={['supplierCode','supplierName','telephone','address','email']} />
    </div>
  );
}
function Table({ rows, cols }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-indigo-50"><tr>{cols.map(c=><th key={c} className="p-2 text-left">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r,i)=>(<tr key={i} className="border-t">{cols.map(c=><td key={c} className="p-2">{r[c]}</td>)}</tr>))}</tbody>
      </table>
    </div>
  );
}
