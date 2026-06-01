import { useState } from 'react';
import api from '../api/axios';

export default function Reports() {
  const [entity, setEntity] = useState('shipment');
  const [period, setPeriod] = useState('daily');
  const [rows, setRows] = useState([]);
  const run = async () => {
    const { data } = await api.get(`/reports/${entity}/${period}`);
    setRows(data);
  };
  const cols = rows[0] ? Object.keys(rows[0]) : [];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-indigo-700">Reports</h1>
      <div className="bg-white rounded-xl shadow p-6 flex flex-wrap gap-3 items-end">
        <div>
          <label className="block text-sm">Entity</label>
          <select className="border rounded p-2" value={entity} onChange={e=>setEntity(e.target.value)}>
            <option value="supplier">Supplier</option>
            <option value="shipment">Shipment</option>
            <option value="delivery">Delivery</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Period</label>
          <select className="border rounded p-2" value={period} onChange={e=>setPeriod(e.target.value)}>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
        <button onClick={run} className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Generate</button>
      </div>
      {rows.length > 0 && (
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-indigo-50"><tr>{cols.map(c=><th key={c} className="p-2 text-left">{c}</th>)}</tr></thead>
            <tbody>{rows.map((r,i)=>(<tr key={i} className="border-t">{cols.map(c=><td key={c} className="p-2">{String(r[c]).slice(0,30)}</td>)}</tr>))}</tbody>
          </table>
        </div>
      )}
      {rows.length === 0 && <p className="text-slate-500">No data yet — choose options and click Generate.</p>}
    </div>
  );
}
