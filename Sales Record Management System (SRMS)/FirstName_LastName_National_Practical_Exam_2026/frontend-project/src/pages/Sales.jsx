import { useEffect, useState } from 'react';
import api from '../api/axios';

const empty = { salesDate:'', paymentMethod:'Cash', totalAmountPaid:'', customerNumber:'', productCode:'' };

export default function Sales() {
  const [list, setList] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [f, setF] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = async () => {
    const [s, c, p] = await Promise.all([api.get('/sales'), api.get('/customers'), api.get('/products')]);
    setList(s.data); setCustomers(c.data); setProducts(p.data);
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (editId) await api.put(`/sales/${editId}`, f);
    else await api.post('/sales', f);
    setF(empty); setEditId(null); load();
  };
  const edit = (s) => {
    setEditId(s.invoiceNumber);
    setF({ salesDate: s.salesDate?.split('T')[0] || '', paymentMethod: s.paymentMethod,
      totalAmountPaid: s.totalAmountPaid, customerNumber: s.customerNumber || '', productCode: s.productCode || '' });
  };
  const del = async (id) => { if (confirm('Delete sale?')) { await api.delete(`/sales/${id}`); load(); } };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Sales</h2>
      <form onSubmit={submit} className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-2 gap-3">
        <input type="date" required className="border p-2 rounded" value={f.salesDate} onChange={e=>setF({...f,salesDate:e.target.value})}/>
        <select className="border p-2 rounded" value={f.paymentMethod} onChange={e=>setF({...f,paymentMethod:e.target.value})}>
          <option>Cash</option><option>Card</option><option>Mobile Money</option><option>Bank Transfer</option>
        </select>
        <select required className="border p-2 rounded" value={f.customerNumber} onChange={e=>setF({...f,customerNumber:e.target.value})}>
          <option value="">-- Customer --</option>
          {customers.map(c => <option key={c.customerNumber} value={c.customerNumber}>{c.firstName} {c.lastName}</option>)}
        </select>
        <select required className="border p-2 rounded" value={f.productCode} onChange={e=>setF({...f,productCode:e.target.value})}>
          <option value="">-- Product --</option>
          {products.map(p => <option key={p.productCode} value={p.productCode}>{p.productName}</option>)}
        </select>
        <input type="number" step="0.01" required className="border p-2 rounded md:col-span-2" placeholder="Total Amount Paid" value={f.totalAmountPaid} onChange={e=>setF({...f,totalAmountPaid:e.target.value})}/>
        <button className="md:col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700">{editId ? 'Update Sale' : 'Add Sale'}</button>
        {editId && <button type="button" onClick={()=>{setF(empty);setEditId(null);}} className="md:col-span-2 bg-gray-400 text-white py-2 rounded">Cancel</button>}
      </form>
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-200"><tr>
            <th className="p-2">Invoice</th><th className="p-2">Date</th><th className="p-2">Customer</th>
            <th className="p-2">Product</th><th className="p-2">Payment</th><th className="p-2">Total</th><th className="p-2">Actions</th>
          </tr></thead>
          <tbody>{list.map(s => (
            <tr key={s.invoiceNumber} className="border-t">
              <td className="p-2">{s.invoiceNumber}</td>
              <td className="p-2">{s.salesDate?.split('T')[0]}</td>
              <td className="p-2">{s.firstName} {s.lastName}</td>
              <td className="p-2">{s.productName}</td>
              <td className="p-2">{s.paymentMethod}</td>
              <td className="p-2">{Number(s.totalAmountPaid).toFixed(2)}</td>
              <td className="p-2 space-x-2">
                <button onClick={()=>edit(s)} className="text-blue-600 hover:underline">Edit</button>
                <button onClick={()=>del(s.invoiceNumber)} className="text-red-600 hover:underline">Delete</button>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
