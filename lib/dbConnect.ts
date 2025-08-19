import mongoose from 'mongoose'
import { config } from './config'

const dbConnect = async () => {
    try {
        const connectionInstance = await mongoose.connect(
            `${config.mongodb.uri}/${config.mongodb.dbName}`,
            {
                // MongoDB connection options
                maxPoolSize: 10,
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 45000,
            }
        )
        console.log(
            `\n ✅ MongoDB is connected!!! DB Host: ${connectionInstance.connection.host}`,
        )
        return connectionInstance
    } catch (error) {
        console.error('❌ MongoDB connection Failed !!!', error)
        // In production, you might want to exit, but in development, let it continue
        if (process.env.NODE_ENV === 'production') {
            process.exit(1)
        }
        throw error
    }
}

export default dbConnect
