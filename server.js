const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); // order.html ашылуы үшін

// Gmail конфигурациясы
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "СІЗДІҢ_GMAIL@GMAIL.COM", // осында өз gmail енгізесіз
    pass: "APP_PASSWORD",           // қосымша пароль (Google Account → Security → App Passwords)
  },
});

// Заказ қабылдау
app.post("/order", async (req, res) => {
  const { productName, productPrice, customerName, city, delivery, phone } = req.body;

  const orderNumber = Math.floor(100000 + Math.random() * 900000); // 6 таңбалы заказ нөмірі
  const kaspiNumber = "8707 123 4567"; // өзіңіздің Kaspi нөміріңізді қойыңыз

  const mailOptions = {
    from: "СІЗДІҢ_GMAIL@GMAIL.COM",
    to: "СІЗДІҢ_GMAIL@GMAIL.COM", // қай поштаға қабылдағыңыз келеді
    subject: `🆕 Жаңа заказ №${orderNumber}`,
    text: `
Жаңа заказ түсті ✅

Заказ №: ${orderNumber}
Өнім: ${productName}
Бағасы: ${productPrice} тг

Аты: ${customerName}
Қала: ${city}
Жеткізу: ${delivery}
Телефон: ${phone}

Kaspi нөмір: ${kaspiNumber}
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("📩 Email жіберілді:", orderNumber);

    res.json({
      success: true,
      orderNumber,
      kaspiNumber,
    });
  } catch (err) {
    console.error("❌ Email қате:", err);
    res.status(500).json({ success: false, error: "Email жіберілмеді" });
  }
});

// Серверді қосу
app.listen(PORT, () => {
  console.log(`✅ Server running: http://localhost:${PORT}`);
});
