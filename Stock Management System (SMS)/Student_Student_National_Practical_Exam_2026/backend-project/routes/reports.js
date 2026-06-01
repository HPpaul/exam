const express = require('express');
const router = express.Router();
const db = require('../db');

// Report helper
const getReport = async (period) => {
    let interval;
    switch(period) {
        case 'daily': interval = '1 DAY'; break;
        case 'weekly': interval = '1 WEEK'; break;
        case 'monthly': interval = '1 MONTH'; break;
        default: interval = '1 DAY';
    }

    const [stockIn] = await db.query(`
        SELECT SUM(quantityMoved) as totalIn 
        FROM StockTransaction 
        WHERE transactionType = 'Stock In' AND transactionDate >= DATE_SUB(CURDATE(), INTERVAL ${interval})
    `);

    const [stockOut] = await db.query(`
        SELECT SUM(quantityMoved) as totalOut 
        FROM StockTransaction 
        WHERE transactionType = 'Stock Out' AND transactionDate >= DATE_SUB(CURDATE(), INTERVAL ${interval})
    `);

    const [available] = await db.query(`
        SELECT SUM(quantityInStock) as totalAvailable FROM Product
    `);

    return {
        stockIn: stockIn[0].totalIn || 0,
        stockOut: stockOut[0].totalOut || 0,
        availableStock: available[0].totalAvailable || 0
    };
};

router.get('/daily', async (req, res) => {
    try { res.json(await getReport('daily')); } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/weekly', async (req, res) => {
    try { res.json(await getReport('weekly')); } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/monthly', async (req, res) => {
    try { res.json(await getReport('monthly')); } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
