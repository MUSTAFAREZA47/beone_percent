import { validateEnv } from './config'
import dbConnect from './dbConnect'

export async function initializeApp() {
  try {
    // Validate environment variables
    validateEnv()
    
    // Only try to connect to MongoDB if we're not in a build process
    if (process.env.NODE_ENV !== 'production' || process.env.MONGODB_URI) {
      await dbConnect()
    }
    
    console.log('🚀 App initialized successfully!')
  } catch (error) {
    console.error('❌ Failed to initialize app:', error)
    // In production, you might want to exit
    if (process.env.NODE_ENV === 'production') {
      process.exit(1)
    }
  }
} 