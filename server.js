import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import nodemailer from "nodemailer";
import multer from "multer";   // ✅ multer қосамыз

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// multer setup (жүктелген файлты жадыда ұстайды)
const upload = multer({ storage: multer.memoryStorage() });

// Маршрут заказ үшін
app.post("/order", upload.single("receipt"), async (req, res) => {
  const { name, price, img, fullname, phone, address } = req.body;
  const file = req.file; // ✅ Чек файлын аламыз

  try {
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "akguldemegenova07@gmail.com",
        pass: "yorugmejcrjjrzyo"
      }
    });

    let mailOptions = {
      from: "akguldemegenova07@gmail.com",
      to: "akguldemegenova07@gmail.com",
      subject: "🛒 Жаңа заказ түсті!",
      html: `
        <h2>Жаңа заказ!</h2>
        <p><b>Тауар:</b> ${name}</p>
        <p><b>Бағасы:</b> ${price} ₸</p>
        <p><b>Сурет:</b> <img src="${img}" width="100"/></p>
        <hr>
        <p><b>Аты-жөні:</b> ${fullname}</p>
        <p><b>Телефон:</b> ${phone}</p>
        <p><b>Адрес:</b> ${address}</p>
      `,
      attachments: file
        ? [
            {
              filename: file.originalname,
              content: file.buffer
            }
          ]
        : []
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "✅ Заказыңыз қабылданды !" });
  } catch (error) {
    console.error("❌ Mail error:", error);
    res.status(500).json({ success: false, message: "Қате: почта жіберілмеді" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
