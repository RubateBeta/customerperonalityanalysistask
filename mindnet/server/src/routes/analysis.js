import express from 'express';
import { analyzeSentiment } from '../services/hf.js';

const router = express.Router();

router.post('/text', async (req, res) => {
	const { text = '' } = req.body || {};
	const result = await analyzeSentiment(text);
	res.json(result);
});

router.post('/face', async (req, res) => {
	res.json({ emotion: 'neutral', score: 0.5 });
});

export default router;