import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { initDB } from './db.js';
import delegateRoutes from './routes/delegates.js';
import chatRoutes from './routes/chat.js';
import organizationRoutes from './routes/organizations.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Initialize database
initDB();

// Routes
app.use('/api/delegates', delegateRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/organizations', organizationRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`✓ Backend server running on http://localhost:${PORT}`);
});
