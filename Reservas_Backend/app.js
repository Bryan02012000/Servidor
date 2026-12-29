require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const usersRoutes = require('./src/Routes/users');
const reservationRoutes = require('./src/Routes/reservations');
const orderRoutes = require('./src/Routes/orders');
const productRoutes = require('./src/Routes/products');
const authRoutes = require('./src/Routes/auth');
const { protect } = require('./src/middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/users', protect, usersRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/orders', protect, orderRoutes);
app.use('/api/products', protect, productRoutes);
app.use('/api/auth', authRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MONGO CONECTADO!!");
})
.catch((err) => {
    console.log("Fallo: " + err);
});

const PUERTO = process.env.PORT || 3000;
app.listen(PUERTO, () => {
    console.log("SERVIDOR ESCUCHANDO EN EL PUERTO " + PUERTO);
});