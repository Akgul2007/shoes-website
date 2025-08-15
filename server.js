// server.js
const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Nodemailer конфигурациясы (Vercel Environment Variables қолдансаңыз)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL || 'akguldemegenova07@gmail.com',
        pass: process.env.PASS || 'YOUR_GOOGLE_APP_PASSWORD'
    }
});

// Kaspi нөміріңіз
const kaspiNumber = '+7-707-640-2007 (Ақгүл Д)';

// Заказ нөмірін есептеу
let orderCounter = 1;

// POST /order маршруты
app.post('/order', async (req, res) => {
    try {
        const { productName, productPrice, customerName, city, delivery, phone } = req.body;

        const order = {
            id: orderCounter++,
            kaspiNumber,
            productName,
            productPrice,
            customerName,
            city,
            delivery,
            phone,
            timestamp: new Date().toISOString()
        };

        // Email хабарлама
        const mailOptions = {
            from: process.env.EMAIL || 'akguldemegenova07@gmail.com',
            to: process.env.EMAIL || 'akguldemegenova07@gmail.com',
            subject: `Жаңа заказ №${order.id}`,
            text: `
Жаңа заказ келді!

Өнім: ${order.productName}
Бағасы: ${order.productPrice} тг
Аты: ${order.customerName}
Қала: ${order.city}
Жеткізу: ${order.delivery}
Телефон: ${order.phone}
Kaspi нөмірі: ${order.kaspiNumber}
Уақыты: ${order.timestamp}

Ақшаны көрсетілген Kaspi нөміріне салыңыз, міндетті түрде заказдық номерін комментарияға белгілеңіз.
            `
        };

        await transporter.sendMail(mailOptions);

        console.log('🆕 Жаңа заказ келді:', order);
        console.log('📩 Email жіберілді!');

        res.json({ orderNumber: order.id, kaspiNumber: order.kaspiNumber });
    } catch (err) {
        console.error('Email жіберу қатесі:', err);
        res.status(500).json({ error: 'Email жіберу қатесі' });
    }
});

// Серверді іске қосу
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
