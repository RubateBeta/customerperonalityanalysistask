import { useEffect, useState } from 'react'
import axios from 'axios'

export default function WearablesWidget() {
	const [summary, setSummary] = useState(null)
	useEffect(() => {
		(async () => {
			const { data } = await axios.get('/api/wearables/summary')
			setSummary(data)
		})()
	}, [])
	if (!summary) return null
	return (
		<div style={{ marginTop: 8 }}>
			<p>Heart rate avg: {summary.data.heartRateAvg} — Sleep: {summary.data.sleepHours}h — Steps: {summary.data.steps}</p>
			<p><em>{summary.suggestion}</em></p>
		</div>
	)
}