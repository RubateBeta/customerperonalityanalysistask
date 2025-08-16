import Groq from 'groq-sdk';

function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

export async function streamGroqChat({ io, socket, socketEvent, userId, message, locale }) {
	const apiKey = process.env.GROQ_API_KEY;
	if (!apiKey) {
		const tokens = ("I hear you. " + (message || '') + " — you are not alone. Let's take one small step: try a 2-minute breathing exercise. How does that feel?").split(' ');
		for (const t of tokens) {
			socket.emit(socketEvent, t + ' ');
			await sleep(40);
		}
		return;
	}
	const groq = new Groq({ apiKey });
	const prompt = `You are MindNet, a warm, supportive mental health companion. Be brief, empathetic, non-judgmental. Offer 1-2 actionable coping suggestions. Encourage professional help when appropriate. Keep tone positive. Language code: ${locale || 'en'}. User: ${message}`;
	const response = await groq.chat.completions.create({
		model: 'llama-3.3-70b-versatile',
		messages: [
			{ role: 'system', content: 'You are a supportive, ethical mental health assistant. You do not give medical diagnoses. Provide general well-being guidance and suggest seeking professional help when needed.' },
			{ role: 'user', content: prompt }
		],
		stream: true,
		temperature: 0.6,
		max_tokens: 300
	});
	for await (const chunk of response) {
		const part = chunk?.choices?.[0]?.delta?.content || '';
		if (part) socket.emit(socketEvent, part);
	}
}