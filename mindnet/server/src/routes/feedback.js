import express from 'express';

const mem = []
const router = express.Router();

router.post('/', (req, res) => {
	const { userId = 'demo', messageId = '', rating = 0, comment = '' } = req.body || {};
	mem.push({ id: String(Date.now()), userId, messageId, rating, comment, createdAt: new Date().toISOString() })
	res.json({ success: true })
});

router.get('/', (req, res) => {
	res.json({ count: mem.length })
});

export default router;