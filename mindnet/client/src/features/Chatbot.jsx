import { useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import axios from 'axios'

const socket = io(import.meta.env.VITE_SERVER_URL || 'http://localhost:8080')

export default function Chatbot() {
	const [messages, setMessages] = useState([])
	const [input, setInput] = useState('')
	const [risk, setRisk] = useState(null)
	const endRef = useRef(null)
	const userId = 'demo'

	useEffect(() => {
		function onChunk(part) {
			setMessages(prev => {
				const copy = [...prev]
				if (copy.length && copy[copy.length-1].role === 'assistant' && !copy[copy.length-1].done) {
					copy[copy.length-1].text += part
					return copy
				}
				return [...copy, { role: 'assistant', text: part, done: false }]
			})
		}
		function onDone() {
			setMessages(prev => prev.map((m,i,arr)=> i===arr.length-1 ? { ...m, done: true } : m))
		}
		function onRisk(payload) {
			setRisk(payload)
		}
		socket.on('chat:assistant_chunk', onChunk)
		socket.on('chat:assistant_done', onDone)
		socket.on('chat:risk_alert', onRisk)
		return () => {
			socket.off('chat:assistant_chunk', onChunk)
			socket.off('chat:assistant_done', onDone)
			socket.off('chat:risk_alert', onRisk)
		}
	}, [])

	useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

	async function send() {
		if (!input.trim()) return
		const text = input.trim()
		setMessages(prev => [...prev, { role: 'user', text }])
		setInput('')
		socket.emit('chat:user_message', { userId, message: text, locale: 'en' })
		try {
			await axios.post('/api/chat/analyze', { userId, text })
		} catch {}
	}

	async function feedback(helpful) {
		try { await axios.post('/api/feedback', { userId, rating: helpful ? 1 : 0, comment: '' }) } catch {}
	}

	return (
		<div className="chatbot">
			{risk?.level === 'high' && (
				<div className="bubble assistant" style={{ border: '1px solid #ff1744' }}>
					High-risk language detected. If you feel unsafe: <a href="https://988lifeline.org" target="_blank" rel="noreferrer">Contact 988 Lifeline</a> or local emergency services. <button onClick={()=>window.open('https://988lifeline.org','_blank')}>Connect Now</button>
				</div>
			)}
			<div className="chat-window">
				{messages.map((m, idx) => (
					<div key={idx} className={`bubble ${m.role}`}>{m.text}</div>
				))}
				<div ref={endRef} />
			</div>
			<div className="chat-input">
				<input value={input} onChange={e=>setInput(e.target.value)} placeholder="Share what's on your mind..." onKeyDown={(e)=>{ if(e.key==='Enter') send() }} />
				<button onClick={send}>Send</button>
			</div>
			<div style={{ display:'flex', gap:8, marginTop:6 }}>
				<span>Was this helpful?</span>
				<button onClick={()=>feedback(true)}>👍</button>
				<button onClick={()=>feedback(false)}>👎</button>
			</div>
		</div>
	)
}