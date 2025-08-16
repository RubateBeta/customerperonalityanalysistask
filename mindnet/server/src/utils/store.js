const globalStore = global.__mindnetStore || { users: new Map(), sessions: new Map(), journals: new Map() };
if (!global.__mindnetStore) global.__mindnetStore = globalStore;

export function getUserProfile(userId) {
	if (!globalStore.users.has(userId)) {
		globalStore.users.set(userId, { userId, name: 'Guest', preferences: { theme: 'dark', language: 'en' }, badges: [], streak: 0 });
	}
	return globalStore.users.get(userId);
}

export function saveUserProfile(userId, data) {
	const merged = { ...getUserProfile(userId), ...data };
	globalStore.users.set(userId, merged);
	return merged;
}

export function getSessions(userId) {
	if (!globalStore.sessions.has(userId)) globalStore.sessions.set(userId, []);
	return globalStore.sessions.get(userId);
}

export function addSessionMessage(userId, message) {
	const list = getSessions(userId);
	list.push({ ...message, createdAt: new Date().toISOString() });
}

export function getJournal(userId) {
	if (!globalStore.journals.has(userId)) globalStore.journals.set(userId, []);
	return globalStore.journals.get(userId);
}

export function addJournalEntry(userId, entry) {
	const list = getJournal(userId);
	list.push({ id: String(Date.now()), ...entry, createdAt: new Date().toISOString() });
	return list[list.length - 1];
}

export function clearUserData(userId) {
	globalStore.sessions.delete(userId);
	globalStore.journals.delete(userId);
}