import { useEffect, useRef, useState } from 'react'

export default function VoiceTherapist() {
	const [listening, setListening] = useState(false)
	const [transcript, setTranscript] = useState('')
	const recognitionRef = useRef(null)

	useEffect(() => {
		const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
		if (SpeechRecognition) {
			const rec = new SpeechRecognition()
			rec.lang = 'en-US'
			rec.continuous = true
			rec.interimResults = true
			rec.onresult = (event) => {
				let text = ''
				for (let i = event.resultIndex; i < event.results.length; i++) {
					text += event.results[i][0].transcript
				}
				setTranscript(text)
			}
			rec.onend = () => setListening(false)
			rec.onerror = () => setListening(false)
			rec.onstart = () => setListening(true)
			recognitionRef.current = rec
		}
	}, [])

	function toggle() {
		const rec = recognitionRef.current
		if (!rec) return
		if (listening) rec.stop(); else rec.start()
	}

	function speak(text) {
		const utter = new SpeechSynthesisUtterance(text)
		utter.rate = 1
		utter.pitch = 1
		window.speechSynthesis.speak(utter)
	}

	useEffect(() => {
		if (transcript && !listening) {
			speak('Thank you for sharing. I hear stress in your voice. Try a short breathing break: inhale 4, hold 4, exhale 6. How do you feel?')
		}
	}, [listening])

	return (
		<div className="voice-therapist">
			<p>{transcript || 'Click start and speak to MindNet.'}</p>
			<button onClick={toggle}>{listening ? 'Stop' : 'Start'}</button>
		</div>
	)
}