import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Customers() {
  const [list, setList] = useState([]);
  const [f, setF] = useState({ firstName:'', lastName:'', telephone:'', address:'' });

  const load = () => api.get('/customers').then(r => setList(r.data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/customers', f);
    setF({ firstName:'', lastName:'', telephone:'', address:'' });
    load();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Customers</h2>
      <form onSubmit={submit} className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-2 gap-3">
        <input required className="border p-2 rounded" placeholder="First Name" value={f.firstName} onChange={e=>setF({...f,firstName:e.target.value})}/>
        <input required className="border p-2 rounded" placeholder="Last Name" value={f.lastName} onChange={e=>setF({...f,lastName:e.target.value})}/>
        <input className="border p-2 rounded" placeholder="Telephone" value={f.telephone} onChange={e=>setF({...f,telephone:e.target.value})}/>
        <input className="border p-2 rounded" placeholder="Address" value={f.address} onChange={e=>setF({...f,address:e.target.value})}/>
        <button className="md:col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add Customer</button>
      </form>
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-200"><tr>
            <th className="p-2">#</th><th className="p-2">Name</th><th className="p-2">Tel</th><th className="p-2">Address</th>
          </tr></thead>
          <tbody>{list.map(c => (
            <tr key={c.customerNumber} className="border-t">
              <td className="p-2">{c.customerNumber}</td>
              <td className="p-2">{c.firstName} {c.lastName}</td>
              <td className="p-2">{c.telephone}</td>
              <td className="p-2">{c.address}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
