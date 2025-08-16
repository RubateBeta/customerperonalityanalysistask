import express from 'express';
import { analyzeSentiment, summarize } from '../services/hf.js';
import { addSessionMessage, getSessions } from '../utils/store.js';

const router = express.Router();

router.post('/analyze', async (req, res) => {
	const { userId = 'demo', text = '' } = req.body || {};
	const sentiment = await analyzeSentiment(text);
	const summary = await summarize(text);
	addSessionMessage(userId, { role: 'user', text, sentiment });
	addSessionMessage(userId, { role: 'assistant', text: `Summary: ${summary}`, type: 'summary' });
	res.json({ sentiment, summary });
});

router.get('/history', (req, res) => {
	const userId = String(req.query.userId || 'demo');
	res.json({ history: getSessions(userId) });
});

export default router;