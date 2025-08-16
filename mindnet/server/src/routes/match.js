import express from 'express';
import crypto from 'crypto';

const router = express.Router();

router.post('/find', (req, res) => {
	const { tags = ['student','stress'], language = 'en' } = req.body || {};
	const roomId = crypto.randomBytes(6).toString('hex');
	res.json({ roomId, tags, language, icebreaker: 'What small win did you have today?' });
});

export default router;