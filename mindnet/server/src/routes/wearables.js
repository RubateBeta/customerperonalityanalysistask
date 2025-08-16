import express from 'express';

const router = express.Router();

router.get('/summary', (req, res) => {
	const data = {
		heartRateAvg: 78,
		sleepHours: 6.5,
		steps: 8200,
		stressIndex: 0.42
	};
	const suggestion = data.stressIndex > 0.5 ? 'High stress detected. Consider a short walk and hydration.' : 'You seem stable. Keep your routine and try a 5-min mindfulness break.';
	res.json({ data, suggestion });
});

export default router;