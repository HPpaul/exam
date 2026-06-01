import { useState } from 'react';
import api from '../api/axios';

const WarehousePage = () => {
    const [formData, setFormData] = useState({
        warehouseCode: '',
        warehouseName: '',
        warehouseLocation: ''
    });
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/warehouses', formData);
            setMessage({ type: 'success', text: 'Warehouse added successfully!' });
            setFormData({ warehouseCode: '', warehouseName: '', warehouseLocation: '' });
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to add warehouse.' });
        }
    };

    return (
        <div className="card" style={{ maxWidth: '400px', margin: '20px auto' }}>
            <h2 style={{ color: '#0275d8', marginBottom: '20px' }}>Add New Warehouse</h2>
            {message.text && (
                <div style={{ padding: '10px', marginBottom: '15px', borderRadius: '4px', backgroundColor: message.type === 'success' ? '#dff0d8' : '#f2dede', color: message.type === 'success' ? '#3c763d' : '#a94442' }}>
                    {message.text}
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Warehouse Code</label>
                    <input type="text" required value={formData.warehouseCode} onChange={(e) => setFormData({...formData, warehouseCode: e.target.value})} />
                </div>
                <div className="form-group">
                    <label>Warehouse Name</label>
                    <input type="text" required value={formData.warehouseName} onChange={(e) => setFormData({...formData, warehouseName: e.target.value})} />
                </div>
                <div className="form-group">
                    <label>Location</label>
                    <input type="text" required value={formData.warehouseLocation} onChange={(e) => setFormData({...formData, warehouseLocation: e.target.value})} />
                </div>
                <button type="submit" className="primary-btn" style={{ width: '100%' }}>Add Warehouse</button>
            </form>
        </div>
    );
};

export default WarehousePage;
