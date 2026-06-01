import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Products() {
  const [list, setList] = useState([]);
  const [f, setF] = useState({ productName:'', quantitySold:0, unitPrice:'' });

  const load = () => api.get('/products').then(r => setList(r.data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/products', f);
    setF({ productName:'', quantitySold:0, unitPrice:'' });
    load();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Products</h2>
      <form onSubmit={submit} className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-3 gap-3">
        <input required className="border p-2 rounded" placeholder="Product Name" value={f.productName} onChange={e=>setF({...f,productName:e.target.value})}/>
        <input type="number" className="border p-2 rounded" placeholder="Quantity Sold" value={f.quantitySold} onChange={e=>setF({...f,quantitySold:e.target.value})}/>
        <input type="number" step="0.01" required className="border p-2 rounded" placeholder="Unit Price" value={f.unitPrice} onChange={e=>setF({...f,unitPrice:e.target.value})}/>
        <button className="md:col-span-3 bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add Product</button>
      </form>
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-200"><tr>
            <th className="p-2">Code</th><th className="p-2">Name</th><th className="p-2">Qty Sold</th><th className="p-2">Unit Price</th>
          </tr></thead>
          <tbody>{list.map(p => (
            <tr key={p.productCode} className="border-t">
              <td className="p-2">{p.productCode}</td>
              <td className="p-2">{p.productName}</td>
              <td className="p-2">{p.quantitySold}</td>
              <td className="p-2">{Number(p.unitPrice).toFixed(2)}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
