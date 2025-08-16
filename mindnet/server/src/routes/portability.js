import express from 'express';
import { getSessions, getJournal, clearUserData } from '../utils/store.js';

const router = express.Router();

router.get('/download', (req, res) => {
	const userId = String(req.query.userId || 'demo');
	const payload = { sessions: getSessions(userId), journal: getJournal(userId) };
	res.setHeader('Content-Disposition', 'attachment; filename="mindnet-data.json"');
	res.json(payload);
});

router.delete('/delete', (req, res) => {
	const { userId = 'demo' } = req.body || {};
	clearUserData(userId);
	res.json({ success: true, message: 'Data deleted' });
});

export default router;