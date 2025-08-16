import express from 'express';
import { addJournalEntry, getJournal } from '../utils/store.js';

const router = express.Router();

router.get('/', (req, res) => {
	const userId = String(req.query.userId || 'demo');
	res.json({ entries: getJournal(userId) });
});

router.post('/', (req, res) => {
	const { userId = 'demo', mood = 'neutral', note = '', tags = [] } = req.body || {};
	const entry = addJournalEntry(userId, { mood, note, tags });
	res.json({ entry });
});

export default router;