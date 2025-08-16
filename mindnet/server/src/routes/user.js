import express from 'express';
import { getUserProfile, saveUserProfile, clearUserData } from '../utils/store.js';

const router = express.Router();

router.post('/otp/request', (req, res) => {
	res.json({ success: true, message: 'OTP sent (mock).', otp: '123456' });
});

router.post('/otp/verify', (req, res) => {
	const { otp } = req.body || {};
	res.json({ success: otp === '123456', token: 'mock-jwt', userId: 'demo' });
});

router.get('/me', (req, res) => {
	const userId = String(req.query.userId || 'demo');
	res.json(getUserProfile(userId));
});

router.post('/me', (req, res) => {
	const { userId = 'demo', profile = {} } = req.body || {};
	res.json(saveUserProfile(userId, profile));
});

router.delete('/me', (req, res) => {
	const { userId = 'demo' } = req.body || {};
	clearUserData(userId);
	res.json({ success: true });
});

export default router;