import { useState } from 'react';
import api from '../api/axios';

const ProductPage = () => {
    const [formData, setFormData] = useState({
        productCode: '',
        productName: '',
        category: '',
        quantityInStock: 0,
        unitPrice: '',
        supplierName: '',
        dateReceived: ''
    });
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/products', formData);
            setMessage({ type: 'success', text: 'Product added successfully!' });
            setFormData({
                productCode: '',
                productName: '',
                category: '',
                quantityInStock: 0,
                unitPrice: '',
                supplierName: '',
                dateReceived: ''
            });
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to add product.' });
        }
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '20px auto' }}>
            <h2 style={{ color: '#0275d8', marginBottom: '20px' }}>Add New Product</h2>
            {message.text && (
                <div style={{ padding: '10px', marginBottom: '15px', borderRadius: '4px', backgroundColor: message.type === 'success' ? '#dff0d8' : '#f2dede', color: message.type === 'success' ? '#3c763d' : '#a94442' }}>
                    {message.text}
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Product Code</label>
                    <input type="text" required value={formData.productCode} onChange={(e) => setFormData({...formData, productCode: e.target.value})} />
                </div>
                <div className="form-group">
                    <label>Product Name</label>
                    <input type="text" required value={formData.productName} onChange={(e) => setFormData({...formData, productName: e.target.value})} />
                </div>
                <div className="form-group">
                    <label>Category</label>
                    <input type="text" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} />
                </div>
                <div className="form-group">
                    <label>Unit Price</label>
                    <input type="number" step="0.01" required value={formData.unitPrice} onChange={(e) => setFormData({...formData, unitPrice: e.target.value})} />
                </div>
                <div className="form-group">
                    <label>Supplier Name</label>
                    <input type="text" value={formData.supplierName} onChange={(e) => setFormData({...formData, supplierName: e.target.value})} />
                </div>
                <div className="form-group">
                    <label>Date Received</label>
                    <input type="date" required value={formData.dateReceived} onChange={(e) => setFormData({...formData, dateReceived: e.target.value})} />
                </div>
                <button type="submit" className="primary-btn" style={{ width: '100%' }}>Add Product</button>
            </form>
        </div>
    );
};

export default ProductPage;
