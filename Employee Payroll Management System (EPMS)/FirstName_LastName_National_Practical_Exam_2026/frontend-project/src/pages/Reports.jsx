import { useState } from 'react';
import api from '../api';

export default function Reports() {
  const [period, setPeriod] = useState('daily');
  const [data, setData] = useState(null);
  const run = async (p) => {
    setPeriod(p);
    const { data } = await api.get(`/reports/${p}`);
    setData(data);
  };
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4 text-blue-800">Reports</h2>
        <div className="flex flex-wrap gap-2">
          {['daily','weekly','monthly'].map(p => (
            <button key={p} onClick={()=>run(p)}
              className={`px-4 py-2 rounded font-semibold ${period===p && data ? 'bg-blue-800 text-white' : 'bg-blue-100 text-blue-800 hover:bg-blue-200'}`}>
              {p.charAt(0).toUpperCase()+p.slice(1)} Report
            </button>
          ))}
        </div>
      </div>

      {data && (
        <>
          <Section title={`Employees hired (${data.period})`} rows={data.employees}
            cols={[['employeeNumber','#'],['firstName','First'],['lastName','Last'],['position','Position'],['hiredDate','Hired']]} />
          <Section title="Departments" rows={data.departments}
            cols={[['departmentCode','Code'],['departmentName','Name']]} />
          <Section title={`Salaries paid (${data.period})`} rows={data.salaries}
            cols={[['firstName','First'],['lastName','Last'],['monthOfPayment','Month'],['grossSalary','Gross'],['totalDeduction','Deduction'],['netSalary','Net']]} />
        </>
      )}
    </div>
  );
}

function Section({ title, rows, cols }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
      <h3 className="text-lg font-bold mb-3">{title} ({rows.length})</h3>
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100"><tr>{cols.map(([,l]) => <th key={l} className="p-2 text-left">{l}</th>)}</tr></thead>
        <tbody>
          {rows.map((r,i) => (
            <tr key={i} className="border-t">
              {cols.map(([k]) => <td key={k} className="p-2">{String(r[k] ?? '').slice(0,40)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
