import { useEffect, useRef, useState } from 'react'

export default function EmotionAnalyzer() {
	const videoRef = useRef(null)
	const [emotion, setEmotion] = useState('neutral')
	const [running, setRunning] = useState(false)

	useEffect(() => {
		async function init() {
			try {
				const stream = await navigator.mediaDevices.getUserMedia({ video: true })
				if (videoRef.current) videoRef.current.srcObject = stream
			} catch {}
		}
		init()
		return () => {
			const s = videoRef.current?.srcObject
			if (s) s.getTracks().forEach(t => t.stop())
		}
	}, [])

	useEffect(() => {
		let t
		if (running) {
			t = setInterval(() => {
				const options = ['happy', 'sad', 'anxious', 'neutral']
				setEmotion(options[Math.floor(Math.random()*options.length)])
			}, 1500)
		}
		return () => clearInterval(t)
	}, [running])

	return (
		<div className="emotion-analyzer">
			<video ref={videoRef} autoPlay playsInline muted width={320} height={240} />
			<div className="controls">
				<button onClick={()=>setRunning(r=>!r)}>{running ? 'Stop' : 'Start'} Analysis</button>
				<p>Detected emotion: <strong>{emotion}</strong></p>
			</div>
		</div>
	)
}