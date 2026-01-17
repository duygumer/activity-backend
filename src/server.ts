import 'reflect-metadata'; // InversifyJS için en üstte kalmalı
import express, { Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import * as dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Temel Güvenlik ve Ayarlar
app.use(helmet());
app.use(cors());
app.use(express.json());

// Test Rotası
app.get('/', (req: Request, res: Response) => {
  res.json({ 
    status: "success",
    message: "Sunucu başarıyla başlatıldı!",
    environment: process.env.NODE_ENV || 'development'
  });
});

app.listen(PORT, () => {
  console.log(`-----------------------------------------`);
  console.log(` Sunucu Hazır: http://localhost:${PORT}`);
  console.log(`-----------------------------------------`);
});

app.use((req: Request, res: Response) => {
  res.status(404).json({ message: "Rota bulunamadı" });
});