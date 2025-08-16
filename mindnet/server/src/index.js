import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectToDatabase } from './db/conn.js';
import registerRoutes from './routes/index.js';
import { streamGroqChat } from './services/groq.js';
import { detectRiskLevel } from './utils/risk.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
	cors: {
		origin: '*',
		methods: ['GET', 'POST']
	}
});

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.use(morgan('dev'));

const limiter = rateLimit({ windowMs: 60 * 1000, max: 60 });
app.use('/api/', limiter);

registerRoutes(app);

io.on('connection', (socket) => {
	socket.on('chat:user_message', async (payload) => {
		try {
			const { userId, message, locale } = payload || {};
			const risk = detectRiskLevel(message || '');
			if (risk.isHighRisk) {
				socket.emit('chat:risk_alert', { level: risk.level, resources: risk.resources });
			}
			await streamGroqChat({
				io,
				socket,
				socketEvent: 'chat:assistant_chunk',
				userId,
				message,
				locale,
			});
			socket.emit('chat:assistant_done');
		} catch (error) {
			socket.emit('chat:error', { message: 'Chat failed', error: String(error) });
		}
	});

	socket.on('disconnect', () => {});
});

const PORT = process.env.PORT || 8080;

(async () => {
	await connectToDatabase();
	server.listen(PORT, () => {
		console.log(`Server running on http://localhost:${PORT}`);
	});
})();