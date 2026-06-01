import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Shipment() {
  const init = { shipmentNumber:'', shipmentDate:'', shipmentStatus:'', destination:'', supplierCode:'' };
  const [f, setF] = useState(init);
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(false);
  const load = async () => setRows((await api.get('/shipments')).data);
  useEffect(() => { load(); }, []);
  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editing) await api.put(`/shipments/${f.shipmentNumber}`, f);
      else await api.post('/shipments', f);
      setF(init); setEditing(false); load();
    } catch (er) { alert(er.response?.data?.error || 'Error'); }
  };
  const edit = (r) => { setF({...r, shipmentDate: r.shipmentDate?.slice(0,10)}); setEditing(true); };
  const del = async (id) => { if(confirm('Delete?')) { await api.delete(`/shipments/${id}`); load(); } };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-indigo-700">Shipment</h1>
      <form onSubmit={submit} className="bg-white rounded-xl shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
        <input required disabled={editing} className="border rounded p-2" placeholder="shipmentNumber" value={f.shipmentNumber} onChange={e=>setF({...f,shipmentNumber:e.target.value})}/>
        <input required type="date" className="border rounded p-2" value={f.shipmentDate} onChange={e=>setF({...f,shipmentDate:e.target.value})}/>
        <input required className="border rounded p-2" placeholder="shipmentStatus" value={f.shipmentStatus} onChange={e=>setF({...f,shipmentStatus:e.target.value})}/>
        <input required className="border rounded p-2" placeholder="destination" value={f.destination} onChange={e=>setF({...f,destination:e.target.value})}/>
        <input required className="border rounded p-2 md:col-span-2" placeholder="supplierCode" value={f.supplierCode} onChange={e=>setF({...f,supplierCode:e.target.value})}/>
        <button className="md:col-span-2 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">{editing ? 'Update' : 'Add'} Shipment</button>
        {editing && <button type="button" onClick={()=>{setF(init);setEditing(false);}} className="md:col-span-2 bg-slate-300 py-2 rounded">Cancel</button>}
      </form>
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-indigo-50"><tr>
            {['shipmentNumber','shipmentDate','shipmentStatus','destination','supplierCode','actions'].map(c=><th key={c} className="p-2 text-left">{c}</th>)}
          </tr></thead>
          <tbody>{rows.map(r=>(
            <tr key={r.shipmentNumber} className="border-t">
              <td className="p-2">{r.shipmentNumber}</td>
              <td className="p-2">{r.shipmentDate?.slice(0,10)}</td>
              <td className="p-2">{r.shipmentStatus}</td>
              <td className="p-2">{r.destination}</td>
              <td className="p-2">{r.supplierCode}</td>
              <td className="p-2 space-x-2">
                <button onClick={()=>edit(r)} className="text-indigo-600">Edit</button>
                <button onClick={()=>del(r.shipmentNumber)} className="text-red-600">Delete</button>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
