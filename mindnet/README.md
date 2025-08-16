# MindNet

AI-powered mental health companion for real-time, private self-care: chatbot, voice therapist, emotion analyzer, reports, journal, peer matching, and crisis resources.

- Not a medical device. Not a substitute for therapy. If in crisis, call local emergency or visit 988lifeline.org
- Privacy-first: consent, anonymization, export/delete data

## Stack
- Client: React (Vite), Framer Motion, Three.js (neural background), Chart.js, d3-cloud, Socket.io client
- Server: Node/Express, Socket.io, Groq API (optional), Hugging Face Inference (optional), MongoDB (optional – in-memory fallback)

## Quick start

1. Server
```bash
cd server
cp .env.example .env  # add GROQ_API_KEY or HF_TOKEN if available (optional)
npm run dev
```

2. Client
```bash
cd client
cp .env.example .env
npm run dev
```

Open http://localhost:5173

## Features
- Neural background (black/red) with moving nodes and lines
- Chatbot with streaming responses (Groq or local simulator)
- Voice therapist (speech-to-text, text-to-speech)
- Emotion analyzer (webcam; mock with TFJS-ready structure)
- Reports: pie/line charts, word cloud, export JSON
- Journal: mood, notes, tags
- Peer matching: anonymous room id + icebreakers
- Wearables: mock summary + suggestions
- Crisis detection: keyword-based alerts + resources

## Ethics and safety
- Explicit disclaimer and crisis resources
- Consent-first flows; anonymization
- One-click export and deletion endpoints
- Bias mitigation: configurable models, language fallback; collect feedback for continuous improvement

## Testing/demo
- Uses in-memory store by default; no external services required
- Add GROQ_API_KEY/HF_TOKEN to enable enhanced AI

MIT License
