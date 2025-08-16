const HIGH_RISK_KEYWORDS = [
	'suicide', 'kill myself', 'end it', 'hopeless', 'can\'t go on', 'self-harm',
	'cutting', 'overdose', 'jump off', 'no reason to live', 'gun', 'rope'
];

const RESOURCES = [
	{ name: '988 Suicide & Crisis Lifeline (US)', contact: 'Call or Text 988', url: 'https://988lifeline.org' },
	{ name: 'Emergency Services', contact: 'Call local emergency number', url: '' },
	{ name: 'Crisis Text Line', contact: 'Text HOME to 741741 (US/Canada)', url: 'https://www.crisistextline.org' }
];

export function detectRiskLevel(text) {
	const normalized = (text || '').toLowerCase();
	const matched = HIGH_RISK_KEYWORDS.some(k => normalized.includes(k));
	if (matched) {
		return { isHighRisk: true, level: 'high', resources: RESOURCES };
	}
	return { isHighRisk: false, level: 'low', resources: RESOURCES };
}