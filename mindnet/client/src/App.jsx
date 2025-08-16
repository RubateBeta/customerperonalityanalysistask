import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import NeuralBackground from './components/NeuralBackground'
import Chatbot from './features/Chatbot'
import VoiceTherapist from './features/VoiceTherapist'
import EmotionAnalyzer from './features/EmotionAnalyzer'
import ReportsDashboard from './features/ReportsDashboard'
import Auth from './features/Auth'
import Dashboard from './features/Dashboard'
import './app.css'

export default function App() {
	const [user, setUser] = useState(null)
	useEffect(() => {
		document.title = 'MindNet — AI Mental Health Companion'
	}, [])
	return (
		<div className="app-root">
			<NeuralBackground />
			<header className="hero">
				<motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
					Welcome to MindNet: Your AI-Powered Mental Health Companion
				</motion.h1>
				<p>Private, accessible support to help you reflect, learn, and take the next step — in your language and at your pace.</p>
				<div className="video-embed">
					<iframe width="560" height="315" src="https://www.youtube.com/embed/3QIfkeA6HBY?autoplay=0&mute=1" title="Mental Health Awareness" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
				</div>
			</header>

			<section className="features">
				<div className="card">
					<h2>Sign in</h2>
					{user ? <Dashboard user={user} /> : <Auth onLogin={setUser} />}
				</div>
				<motion.div className="card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
					<h2>AI Assessment</h2>
					<Chatbot />
				</motion.div>
				<motion.div className="card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
					<h2>AI Voice Therapist</h2>
					<VoiceTherapist />
				</motion.div>
				<motion.div className="card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
					<h2>Face Recognition Sentiment Analysis</h2>
					<EmotionAnalyzer />
				</motion.div>
				<motion.div className="card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
					<h2>Reports Analyzer</h2>
					<ReportsDashboard />
				</motion.div>
			</section>

			<footer className="footer">
				<p><strong>Disclaimer:</strong> MindNet is not a substitute for professional therapy or emergency services. If you are in crisis, please contact your local emergency number or visit <a href="https://988lifeline.org" target="_blank" rel="noreferrer">988lifeline.org</a>.</p>
				<p>We prioritize privacy: consent-first flows, anonymization, and one-click data export or deletion.</p>
			</footer>
		</div>
	)
}
