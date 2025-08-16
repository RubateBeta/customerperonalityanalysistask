import mongoose from 'mongoose';

export async function connectToDatabase() {
	const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mindnet';
	mongoose.set('strictQuery', true);
	try {
		await mongoose.connect(mongoUri, { dbName: 'mindnet' });
		console.log('Connected to MongoDB');
	} catch (error) {
		console.warn('Mongo connection failed, continuing with in-memory store. Error:', error?.message || error);
	}
}