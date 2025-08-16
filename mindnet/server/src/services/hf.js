import axios from 'axios';

const HF_SENTIMENT_MODEL = process.env.HF_SENTIMENT_MODEL || 'cardiffnlp/twitter-roberta-base-sentiment-latest';
const HF_SUMMARY_MODEL = process.env.HF_SUMMARY_MODEL || 'facebook/bart-large-cnn';

function ruleBasedSentiment(text) {
	const s = (text || '').toLowerCase();
	const negatives = ['sad', 'anxious', 'anxiety', 'angry', 'depressed', 'tired', 'stress', 'alone', 'hopeless'];
	const positives = ['happy', 'grateful', 'calm', 'relaxed', 'proud', 'excited'];
	let score = 0;
	negatives.forEach(w => { if (s.includes(w)) score -= 1; });
	positives.forEach(w => { if (s.includes(w)) score += 1; });
	const label = score > 0 ? 'POSITIVE' : score < 0 ? 'NEGATIVE' : 'NEUTRAL';
	return { label, score: Math.min(1, Math.abs(score) / 3) };
}

export async function analyzeSentiment(text) {
	const token = process.env.HF_TOKEN;
	if (!token) return ruleBasedSentiment(text);
	try {
		const res = await axios.post(`https://api-inference.huggingface.co/models/${HF_SENTIMENT_MODEL}`,
			{ inputs: text },
			{ headers: { Authorization: `Bearer ${token}` } }
		);
		const arr = Array.isArray(res.data) ? res.data : [];
		const top = Array.isArray(arr[0]) ? arr[0].sort((a,b)=>b.score-a.score)[0] : arr[0];
		return { label: top?.label || 'NEUTRAL', score: top?.score || 0.5 };
	} catch {
		return ruleBasedSentiment(text);
	}
}

export async function summarize(text) {
	const token = process.env.HF_TOKEN;
	if (!token) return text?.slice(0, 300) || '';
	try {
		const res = await axios.post(`https://api-inference.huggingface.co/models/${HF_SUMMARY_MODEL}`,
			{ inputs: text?.slice(0, 1000) },
			{ headers: { Authorization: `Bearer ${token}` } }
		);
		const out = Array.isArray(res.data) ? res.data[0]?.summary_text : '';
		return out || text?.slice(0, 300) || '';
	} catch {
		return text?.slice(0, 300) || '';
	}
}