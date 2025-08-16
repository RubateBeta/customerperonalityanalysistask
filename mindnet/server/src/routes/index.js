import express from 'express';
import chatRoutes from './chat.js';
import analysisRoutes from './analysis.js';
import journalRoutes from './journal.js';
import reportsRoutes from './reports.js';
import userRoutes from './user.js';
import exportRoutes from './portability.js';
import matchRoutes from './match.js';
import wearablesRoutes from './wearables.js';
import feedbackRoutes from './feedback.js';

export default function registerRoutes(app) {
	const router = express.Router();
	router.use('/chat', chatRoutes);
	router.use('/analysis', analysisRoutes);
	router.use('/journal', journalRoutes);
	router.use('/reports', reportsRoutes);
	router.use('/user', userRoutes);
	router.use('/export', exportRoutes);
	router.use('/match', matchRoutes);
	router.use('/wearables', wearablesRoutes);
	router.use('/feedback', feedbackRoutes);
	app.use('/api', router);
}