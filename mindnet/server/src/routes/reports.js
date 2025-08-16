import express from 'express';
import { getSessions } from '../utils/store.js';

const router = express.Router();

router.get('/overview', (req, res) => {
	const userId = String(req.query.userId || 'demo');
	const history = getSessions(userId);
	const counts = { POSITIVE: 0, NEGATIVE: 0, NEUTRAL: 0 };
	history.forEach(h => {
		if (h.sentiment?.label) counts[h.sentiment.label] = (counts[h.sentiment.label] || 0) + 1;
	});
	const tokens = {};
	history.forEach(h => {
		(h.text || '').toLowerCase().split(/[^a-z]+/).forEach(w => {
			if (w && w.length > 3) tokens[w] = (tokens[w] || 0) + 1;
		});
	});
	const wordCloud = Object.entries(tokens).map(([text, value]) => ({ text, value }));
	res.json({ counts, wordCloud, points: history.map((h,i)=>({ x: i, y: h.sentiment?.score || 0.5 })) });
});

export default router;