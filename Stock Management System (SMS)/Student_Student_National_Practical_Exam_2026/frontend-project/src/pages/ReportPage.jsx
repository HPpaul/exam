import { useState, useEffect } from 'react';
import api from '../api/axios';

const ReportPage = () => {
    const [reports, setReports] = useState({
        daily: { stockIn: 0, stockOut: 0, availableStock: 0 },
        weekly: { stockIn: 0, stockOut: 0, availableStock: 0 },
        monthly: { stockIn: 0, stockOut: 0, availableStock: 0 }
    });

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        const [d, w, m] = await Promise.all([
            api.get('/reports/daily'),
            api.get('/reports/weekly'),
            api.get('/reports/monthly')
        ]);
        setReports({
            daily: d.data,
            weekly: w.data,
            monthly: m.data
        });
    };

    const ReportCard = ({ title, data }) => (
        <div className="card">
            <h3 style={{ marginBottom: '15px', color: '#333', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>{title}</h3>
            <div style={{ lineHeight: '2' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Stock In:</span>
                    <span style={{ color: '#3c763d', fontWeight: 'bold' }}>+{data.stockIn}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Stock Out:</span>
                    <span style={{ color: '#a94442', fontWeight: 'bold' }}>-{data.stockOut}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #eee', marginTop: '10px', paddingTop: '10px' }}>
                    <span style={{ fontWeight: 'bold' }}>Total Available:</span>
                    <span style={{ color: '#0275d8', fontWeight: 'bold' }}>{data.availableStock}</span>
                </div>
            </div>
        </div>
    );

    return (
        <div>
            <h1 style={{ marginBottom: '25px' }}>Inventory Reports</h1>
            <div className="grid">
                <ReportCard title="Daily Report" data={reports.daily} />
                <ReportCard title="Weekly Report" data={reports.weekly} />
                <ReportCard title="Monthly Report" data={reports.monthly} />
            </div>
        </div>
    );
};

export default ReportPage;
