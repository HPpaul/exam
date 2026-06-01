const express = require('express');
const cors = require('cors');
const supplierRoutes = require('./routes/supplier');
const shipmentRoutes = require('./routes/shipment');
const deliveryRoutes = require('./routes/delivery');
const reportRoutes   = require('./routes/reports');
const authRoutes     = require('./routes/auth');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/shipments', shipmentRoutes);
app.use('/api/deliveries', deliveryRoutes);
app.use('/api/reports', reportRoutes);

app.get('/', (_, res) => res.send('SCMS Backend Running'));

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend on http://localhost:${PORT}`));
