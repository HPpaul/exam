const express = require('express');
const router = express.Router();
const db = require('../db');

// Add Transaction
router.post('/', async (req, res) => {
    const { transactionDate, quantityMoved, transactionType, productCode, warehouseCode } = req.body;
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        // Insert Transaction
        await connection.query(
            'INSERT INTO StockTransaction (transactionDate, quantityMoved, transactionType, productCode, warehouseCode) VALUES (?, ?, ?, ?, ?)',
            [transactionDate, quantityMoved, transactionType, productCode, warehouseCode]
        );

        // Update Product Stock
        const quantityChange = transactionType === 'Stock In' ? quantityMoved : -quantityMoved;
        await connection.query(
            'UPDATE Product SET quantityInStock = quantityInStock + ? WHERE productCode = ?',
            [quantityChange, productCode]
        );

        await connection.commit();
        res.status(201).json({ message: 'Transaction completed successfully' });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ error: error.message });
    } finally {
        connection.release();
    }
});

// Retrieve Transactions
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT t.*, p.productName, w.warehouseName 
            FROM StockTransaction t
            JOIN Product p ON t.productCode = p.productCode
            JOIN Warehouse w ON t.warehouseCode = w.warehouseCode
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update Transaction
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { transactionDate, quantityMoved, transactionType, productCode, warehouseCode } = req.body;
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        // 1. Get old transaction to revert stock
        const [oldRows] = await connection.query('SELECT * FROM StockTransaction WHERE transactionID = ?', [id]);
        if (oldRows.length === 0) return res.status(404).json({ message: 'Transaction not found' });
        const old = oldRows[0];

        // 2. Revert old stock
        const revertChange = old.transactionType === 'Stock In' ? -old.quantityMoved : old.quantityMoved;
        await connection.query('UPDATE Product SET quantityInStock = quantityInStock + ? WHERE productCode = ?', [revertChange, old.productCode]);

        // 3. Update Transaction
        await connection.query(
            'UPDATE StockTransaction SET transactionDate = ?, quantityMoved = ?, transactionType = ?, productCode = ?, warehouseCode = ? WHERE transactionID = ?',
            [transactionDate, quantityMoved, transactionType, productCode, warehouseCode, id]
        );

        // 4. Apply new stock
        const newChange = transactionType === 'Stock In' ? quantityMoved : -quantityMoved;
        await connection.query('UPDATE Product SET quantityInStock = quantityInStock + ? WHERE productCode = ?', [newChange, productCode]);

        await connection.commit();
        res.json({ message: 'Transaction updated successfully' });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ error: error.message });
    } finally {
        connection.release();
    }
});

// Delete Transaction
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        // 1. Get old transaction to revert stock
        const [oldRows] = await connection.query('SELECT * FROM StockTransaction WHERE transactionID = ?', [id]);
        if (oldRows.length === 0) return res.status(404).json({ message: 'Transaction not found' });
        const old = oldRows[0];

        // 2. Revert stock
        const revertChange = old.transactionType === 'Stock In' ? -old.quantityMoved : old.quantityMoved;
        await connection.query('UPDATE Product SET quantityInStock = quantityInStock + ? WHERE productCode = ?', [revertChange, old.productCode]);

        // 3. Delete Transaction
        await connection.query('DELETE FROM StockTransaction WHERE transactionID = ?', [id]);

        await connection.commit();
        res.json({ message: 'Transaction deleted successfully' });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ error: error.message });
    } finally {
        connection.release();
    }
});

module.exports = router;
