import { useEffect, useState } from 'react'
import axios from 'axios'
import WearablesWidget from './WearablesWidget'
import PeerMatch from './PeerMatch'

export default function Dashboard({ user }) {
	const [profile, setProfile] = useState(null)
	const [history, setHistory] = useState([])
	const [journal, setJournal] = useState([])
	const [mood, setMood] = useState('neutral')
	const [note, setNote] = useState('')
	const [q, setQ] = useState('')

	useEffect(() => {
		(async () => {
			const [p, h, j] = await Promise.all([
				axios.get('/api/user/me?userId=' + user.userId),
				axios.get('/api/chat/history?userId=' + user.userId),
				axios.get('/api/journal?userId=' + user.userId)
			])
			setProfile(p.data)
			setHistory(h.data.history || [])
			setJournal(j.data.entries || [])
		})()
	}, [user.userId])

	async function savePrefs(updates) {
		const { data } = await axios.post('/api/user/me', { userId: user.userId, profile: { preferences: { ...profile.preferences, ...updates } } })
		setProfile(data)
	}

	async function addEntry() {
		const { data } = await axios.post('/api/journal', { userId: user.userId, mood, note, tags: [] })
		setJournal(prev => [data.entry, ...prev])
		setNote('')
	}

	async function exportData() {
		const res = await fetch('/api/export/download?userId=' + user.userId)
		const blob = await res.blob()
		const url = URL.createObjectURL(blob)
		const a = document.createElement('a')
		a.href = url; a.download = 'mindnet-data.json'; a.click(); URL.revokeObjectURL(url)
	}

	async function deleteData() {
		await axios.delete('/api/export/delete', { data: { userId: user.userId } })
		setHistory([]); setJournal([])
	}

	const filtered = q ? history.filter(h => (h.text||'').toLowerCase().includes(q.toLowerCase())) : history

	return (
		<div className="dashboard">
			<h3>Welcome, {profile?.name || 'Friend'}</h3>
			<WearablesWidget />
			<div className="prefs">
				<label>Theme
					<select value={profile?.preferences?.theme || 'dark'} onChange={e=>savePrefs({ theme: e.target.value })}>
						<option value="dark">Dark</option>
						<option value="light">Light</option>
					</select>
				</label>
				<label>Language
					<select value={profile?.preferences?.language || 'en'} onChange={e=>savePrefs({ language: e.target.value })}>
						<option value="en">English</option>
						<option value="hi">Hindi</option>
						<option value="es">Spanish</option>
					</select>
				</label>
				<button onClick={exportData}>Export my data</button>
				<button onClick={deleteData}>Delete my data</button>
			</div>

			<div className="journal-box">
				<h4>Daily Mood Journal</h4>
				<select value={mood} onChange={e=>setMood(e.target.value)}>
					<option value="happy">😊 happy</option>
					<option value="neutral">😐 neutral</option>
					<option value="sad">😞 sad</option>
					<option value="anxious">😰 anxious</option>
				</select>
				<input placeholder="write a note" value={note} onChange={e=>setNote(e.target.value)} />
				<button onClick={addEntry}>Add</button>
				<ul>
					{journal.map(j => (<li key={j.id}>{j.createdAt.slice(0,10)} — {j.mood}: {j.note}</li>))}
				</ul>
			</div>

			<div className="history-box">
				<h4>Recent Session</h4>
				<input placeholder="Search messages" value={q} onChange={e=>setQ(e.target.value)} />
				<div className="chat-window" style={{ height: 180 }}>
					{filtered.slice(-10).map((h,i)=>(
						<div key={i} className={`bubble ${h.role || 'user'}`}>{h.text}</div>
					))}
				</div>
				<div style={{ marginTop: 8 }}>
					<h4>Peer Support</h4>
					<PeerMatch />
				</div>
			</div>
		</div>
	)
}