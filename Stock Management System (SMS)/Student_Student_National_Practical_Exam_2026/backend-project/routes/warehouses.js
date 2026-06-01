const express = require('express');
const router = express.Router();
const db = require('../db');

// Add Warehouse
router.post('/', async (req, res) => {
    const { warehouseCode, warehouseName, warehouseLocation } = req.body;
    try {
        await db.query(
            'INSERT INTO Warehouse (warehouseCode, warehouseName, warehouseLocation) VALUES (?, ?, ?)',
            [warehouseCode, warehouseName, warehouseLocation]
        );
        res.status(201).json({ message: 'Warehouse added successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all warehouses
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Warehouse');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
