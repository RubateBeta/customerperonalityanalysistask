import { useState } from 'react'
import axios from 'axios'

export default function Auth({ onLogin }) {
	const [contact, setContact] = useState('')
	const [stage, setStage] = useState('request')
	const [otp, setOtp] = useState('')
	const [error, setError] = useState('')

	async function requestOtp() {
		setError('')
		await axios.post('/api/user/otp/request', { contact })
		setStage('verify')
	}
	async function verifyOtp() {
		setError('')
		const { data } = await axios.post('/api/user/otp/verify', { otp })
		if (data.success) onLogin({ token: data.token, userId: data.userId })
		else setError('Invalid OTP')
	}

	return (
		<div className="auth-box">
			{stage === 'request' ? (
				<div>
					<input placeholder="Email or phone" value={contact} onChange={e=>setContact(e.target.value)} />
					<button onClick={requestOtp}>Send OTP</button>
				</div>
			) : (
				<div>
					<input placeholder="Enter OTP" value={otp} onChange={e=>setOtp(e.target.value)} />
					<button onClick={verifyOtp}>Verify</button>
				</div>
			)}
			{error && <p style={{ color: '#ff1744' }}>{error}</p>}
		</div>
	)
}