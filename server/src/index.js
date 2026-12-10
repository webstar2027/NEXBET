import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from './lib/db.js';
import authRoutes from './routes/auth.js';
import walletRoutes from './routes/wallet.js';
import paymentRoutes from './routes/payments.js';
import adminRoutes from './routes/admin.js';
import betRoutes from './routes/bets.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.APP_ORIGIN?.split(',') || true, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use('/api', rateLimit({ windowMs: 60000, limit: 120, standardHeaders: true, legacyHeaders: false }));

app.get('/api/health', async (_req, res) => {
  let db = 'not-configured';
  if (process.env.DATABASE_URL) {
    try { await pool.query('select 1'); db = 'connected'; }
    catch { db = 'unavailable'; }
  }
  res.json({ service: 'NEXBET API', status: 'ok', database: db, realMoneyEnabled: process.env.ENABLE_REAL_MONEY === 'true' });
});

app.use('/api/auth', authRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/bets', betRoutes);

// Serve the Vite-built website from the same Render web service.
const webDist = path.resolve(__dirname, '../../dist');
app.use(express.static(webDist));
app.get('*', (_req, res) => res.sendFile(path.join(webDist, 'index.html'), (err) => {
  if (err) res.status(404).send('NEXBET website build not found. Check the Render build command.');
}));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`NEXBET web + API listening on ${port}`));
