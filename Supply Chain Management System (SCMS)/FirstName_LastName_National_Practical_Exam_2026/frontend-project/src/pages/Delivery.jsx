import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Delivery() {
  const init = { deliveryCode:'', deliveryDate:'', quantityDelivered:'', deliveryStatus:'', shipmentNumber:'' };
  const [f, setF] = useState(init);
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(false);
  const load = async () => setRows((await api.get('/deliveries')).data);
  useEffect(() => { load(); }, []);
  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editing) await api.put(`/deliveries/${f.deliveryCode}`, f);
      else await api.post('/deliveries', f);
      setF(init); setEditing(false); load();
    } catch (er) { alert(er.response?.data?.error || 'Error'); }
  };
  const edit = (r) => { setF({...r, deliveryDate: r.deliveryDate?.slice(0,10)}); setEditing(true); };
  const del = async (id) => { if(confirm('Delete?')) { await api.delete(`/deliveries/${id}`); load(); } };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-indigo-700">Delivery</h1>
      <form onSubmit={submit} className="bg-white rounded-xl shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
        <input required disabled={editing} className="border rounded p-2" placeholder="deliveryCode" value={f.deliveryCode} onChange={e=>setF({...f,deliveryCode:e.target.value})}/>
        <input required type="date" className="border rounded p-2" value={f.deliveryDate} onChange={e=>setF({...f,deliveryDate:e.target.value})}/>
        <input required type="number" className="border rounded p-2" placeholder="quantityDelivered" value={f.quantityDelivered} onChange={e=>setF({...f,quantityDelivered:e.target.value})}/>
        <input required className="border rounded p-2" placeholder="deliveryStatus" value={f.deliveryStatus} onChange={e=>setF({...f,deliveryStatus:e.target.value})}/>
        <input required className="border rounded p-2 md:col-span-2" placeholder="shipmentNumber" value={f.shipmentNumber} onChange={e=>setF({...f,shipmentNumber:e.target.value})}/>
        <button className="md:col-span-2 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">{editing ? 'Update' : 'Add'} Delivery</button>
        {editing && <button type="button" onClick={()=>{setF(init);setEditing(false);}} className="md:col-span-2 bg-slate-300 py-2 rounded">Cancel</button>}
      </form>
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-indigo-50"><tr>
            {['deliveryCode','deliveryDate','quantityDelivered','deliveryStatus','shipmentNumber','actions'].map(c=><th key={c} className="p-2 text-left">{c}</th>)}
          </tr></thead>
          <tbody>{rows.map(r=>(
            <tr key={r.deliveryCode} className="border-t">
              <td className="p-2">{r.deliveryCode}</td>
              <td className="p-2">{r.deliveryDate?.slice(0,10)}</td>
              <td className="p-2">{r.quantityDelivered}</td>
              <td className="p-2">{r.deliveryStatus}</td>
              <td className="p-2">{r.shipmentNumber}</td>
              <td className="p-2 space-x-2">
                <button onClick={()=>edit(r)} className="text-indigo-600">Edit</button>
                <button onClick={()=>del(r.deliveryCode)} className="text-red-600">Delete</button>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
