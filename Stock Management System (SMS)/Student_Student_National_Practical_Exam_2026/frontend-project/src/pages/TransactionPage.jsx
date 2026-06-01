import { useState, useEffect } from 'react';
import api from '../api/axios';

const TransactionPage = () => {
    const [transactions, setTransactions] = useState([]);
    const [products, setProducts] = useState([]);
    const [warehouses, setWarehouses] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentId, setCurrentId] = useState(null);
    const [formData, setFormData] = useState({
        transactionDate: '',
        quantityMoved: '',
        transactionType: 'Stock In',
        productCode: '',
        warehouseCode: ''
    });
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchTransactions();
        fetchProducts();
        fetchWarehouses();
    }, []);

    const fetchTransactions = async () => {
        const res = await api.get('/transactions');
        setTransactions(res.data);
    };

    const fetchProducts = async () => {
        const res = await api.get('/products');
        setProducts(res.data);
    };

    const fetchWarehouses = async () => {
        const res = await api.get('/warehouses');
        setWarehouses(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/transactions/${currentId}`, formData);
                setMessage({ type: 'success', text: 'Transaction updated!' });
            } else {
                await api.post('/transactions', formData);
                setMessage({ type: 'success', text: 'Transaction added!' });
            }
            setFormData({ transactionDate: '', quantityMoved: '', transactionType: 'Stock In', productCode: '', warehouseCode: '' });
            setIsEditing(false);
            fetchTransactions();
        } catch (err) {
            setMessage({ type: 'error', text: 'Operation failed.' });
        }
    };

    const handleEdit = (t) => {
        setIsEditing(true);
        setCurrentId(t.transactionID);
        setFormData({
            transactionDate: t.transactionDate.split('T')[0],
            quantityMoved: t.quantityMoved,
            transactionType: t.transactionType,
            productCode: t.productCode,
            warehouseCode: t.warehouseCode
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await api.delete(`/transactions/${id}`);
            fetchTransactions();
        }
    };

    return (
        <div>
            <div className="card">
                <h2 style={{ marginBottom: '20px' }}>{isEditing ? 'Edit Transaction' : 'New Transaction'}</h2>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', alignItems: 'end' }}>
                    <div className="form-group" style={{ marginBottom: '0' }}>
                        <label>Date</label>
                        <input type="date" required value={formData.transactionDate} onChange={(e) => setFormData({...formData, transactionDate: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ marginBottom: '0' }}>
                        <label>Qty</label>
                        <input type="number" required value={formData.quantityMoved} onChange={(e) => setFormData({...formData, quantityMoved: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ marginBottom: '0' }}>
                        <label>Type</label>
                        <select value={formData.transactionType} onChange={(e) => setFormData({...formData, transactionType: e.target.value})}>
                            <option>Stock In</option>
                            <option>Stock Out</option>
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: '0' }}>
                        <label>Product</label>
                        <select required value={formData.productCode} onChange={(e) => setFormData({...formData, productCode: e.target.value})}>
                            <option value="">Select Product</option>
                            {products.map(p => <option key={p.productCode} value={p.productCode}>{p.productName}</option>)}
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: '0' }}>
                        <label>Warehouse</label>
                        <select required value={formData.warehouseCode} onChange={(e) => setFormData({...formData, warehouseCode: e.target.value})}>
                            <option value="">Select Warehouse</option>
                            {warehouses.map(w => <option key={w.warehouseCode} value={w.warehouseCode}>{w.warehouseName}</option>)}
                        </select>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {isEditing && <button type="button" onClick={() => setIsEditing(false)} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>}
                        <button type="submit" className="primary-btn">{isEditing ? 'Update' : 'Add'}</button>
                    </div>
                </form>
            </div>

            <div className="card">
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Product</th>
                            <th>Warehouse</th>
                            <th>Qty</th>
                            <th>Type</th>
                            <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map((t) => (
                            <tr key={t.transactionID}>
                                <td>{t.transactionDate.split('T')[0]}</td>
                                <td>{t.productName}</td>
                                <td>{t.warehouseName}</td>
                                <td>{t.quantityMoved}</td>
                                <td>
                                    <span className={`badge ${t.transactionType === 'Stock In' ? 'badge-in' : 'badge-out'}`}>
                                        {t.transactionType}
                                    </span>
                                </td>
                                <td style={{ textAlign: 'right' }}>
                                    <button onClick={() => handleEdit(t)} style={{ color: '#0275d8', background: 'none', border: 'none', cursor: 'pointer', marginRight: '10px' }}>Edit</button>
                                    <button onClick={() => handleDelete(t.transactionID)} style={{ color: '#d9534f', background: 'none', border: 'none', cursor: 'pointer' }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TransactionPage;
