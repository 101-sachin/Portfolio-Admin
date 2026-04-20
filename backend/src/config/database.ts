import { connect } from 'mongoose';
import dotenv from 'dotenv';
dotenv.config({ quiet: true });

const connectToMongoDB = async () => {
    try {
        const dbUrl = process.env.DBURL;
        if (!dbUrl) {
            throw new Error('DBURL is not defined in the environment variables');
        }
        await connect(dbUrl);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        throw error;
    }
}

export default connectToMongoDB;
