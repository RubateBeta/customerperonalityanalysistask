import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { Chart, ArcElement, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'
import cloud from 'd3-cloud'

Chart.register(ArcElement, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend)

export default function ReportsDashboard() {
	const [overview, setOverview] = useState(null)
	const pieRef = useRef(null)
	const lineRef = useRef(null)
	const cloudRef = useRef(null)

	useEffect(() => {
		(async () => {
			const { data } = await axios.get('/api/reports/overview?userId=demo')
			setOverview(data)
		})()
	}, [])

	useEffect(() => {
		if (!overview) return
		const counts = overview.counts || { POSITIVE:0, NEGATIVE:0, NEUTRAL:0 }
		new Chart(pieRef.current, {
			type: 'pie',
			data: {
				labels: ['Positive', 'Negative', 'Neutral'],
				datasets: [{ data: [counts.POSITIVE, counts.NEGATIVE, counts.NEUTRAL], backgroundColor: ['#4caf50','#f44336','#9e9e9e'] }]
			}
		})
		new Chart(lineRef.current, {
			type: 'line',
			data: {
				labels: overview.points.map(p=>p.x),
				datasets: [{ label: 'Sentiment score', data: overview.points.map(p=>p.y), borderColor: '#e91e63' }]
			}
		})

		const layout = cloud()
			.size([300, 200])
			.words((overview.wordCloud || []).map(d => ({ text: d.text, size: 12 + d.value })))
			.rotate(() => ~~(Math.random() * 2) * 90)
			.font('sans-serif')
			.fontSize(d => d.size)
			.on('end', draw)
		layout.start()

		function draw(words) {
			const canvas = document.createElement('canvas')
			canvas.width = 300; canvas.height = 200
			const ctx = canvas.getContext('2d')
			ctx.fillStyle = 'rgba(0,0,0,0)'
			ctx.fillRect(0,0,300,200)
			ctx.fillStyle = '#ff1744'
			words.forEach(w => {
				ctx.save()
				ctx.translate(150 + w.x, 100 + w.y)
				ctx.rotate(w.rotate * Math.PI / 180)
				ctx.font = `${w.size}px sans-serif`
				ctx.fillText(w.text, 0, 0)
				ctx.restore()
			})
			cloudRef.current.innerHTML = ''
			cloudRef.current.appendChild(canvas)
		}
	}, [overview])

	return (
		<div className="reports">
			<canvas ref={pieRef} width={300} height={300} />
			<canvas ref={lineRef} width={400} height={300} />
			<div ref={cloudRef} />
		</div>
	)
}