import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json());

// Route d'envoi d'email
app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: email,
      to: process.env.EMAIL_USER,
      subject: `📬 Nouveau message de ${name}`,
      text: message,
    });

    console.log("Email envoyé avec succès !");
    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Erreur lors de l’envoi de l’email :", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Démarrage du serveur
app.listen(5000, () => console.log("✅ Backend démarré sur le port 5000"));
