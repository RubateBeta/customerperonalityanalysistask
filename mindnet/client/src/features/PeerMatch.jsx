import { useState } from 'react'
import axios from 'axios'

export default function PeerMatch() {
	const [room, setRoom] = useState(null)
	const [tags, setTags] = useState('student,stress')
	async function find() {
		const { data } = await axios.post('/api/match/find', { tags: tags.split(',').map(s=>s.trim()), language: 'en' })
		setRoom(data)
	}
	return (
		<div>
			<input value={tags} onChange={e=>setTags(e.target.value)} />
			<button onClick={find}>Find peers</button>
			{room && (
				<div style={{ marginTop: 6 }}>
					<p>Room: {room.roomId}</p>
					<p>Icebreaker: {room.icebreaker}</p>
				</div>
			)}
		</div>
	)
}