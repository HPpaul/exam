import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Reports() {
  const [period, setPeriod] = useState('daily');
  const [data, setData] = useState({ sales:[], total:0, count:0 });

  useEffect(() => { api.get(`/reports/${period}`).then(r => setData(r.data)); }, [period]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Sales Reports</h2>
      <div className="flex gap-2 flex-wrap">
        {['daily','weekly','monthly'].map(p => (
          <button key={p} onClick={()=>setPeriod(p)}
            className={`px-4 py-2 rounded ${period===p?'bg-blue-600 text-white':'bg-white border'}`}>
            {p.charAt(0).toUpperCase()+p.slice(1)}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <div className="text-gray-500">Total Sales</div>
          <div className="text-3xl font-bold">{data.count}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-gray-500">Total Revenue</div>
          <div className="text-3xl font-bold">{Number(data.total).toFixed(2)}</div>
        </div>
      </div>
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-200"><tr>
            <th className="p-2">Invoice</th><th className="p-2">Date</th><th className="p-2">Customer</th>
            <th className="p-2">Product</th><th className="p-2">Payment</th><th className="p-2">Amount</th>
          </tr></thead>
          <tbody>{data.sales.map(s => (
            <tr key={s.invoiceNumber} className="border-t">
              <td className="p-2">{s.invoiceNumber}</td>
              <td className="p-2">{s.salesDate?.split('T')[0]}</td>
              <td className="p-2">{s.firstName} {s.lastName}</td>
              <td className="p-2">{s.productName}</td>
              <td className="p-2">{s.paymentMethod}</td>
              <td className="p-2">{Number(s.totalAmountPaid).toFixed(2)}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
