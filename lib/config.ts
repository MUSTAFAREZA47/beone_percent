export const config = {
  nextAuth: {
    secret: process.env.NEXTAUTH_SECRET || "fallback-secret-key-change-in-production",
    url: process.env.NEXTAUTH_URL || "http://localhost:3000",
  },
  mongodb: {
    uri: process.env.MONGODB_URI || "mongodb://localhost:27017",
    dbName: process.env.DB_NAME || "beone_percent",
  },
} as const

// Validate required environment variables
export function validateEnv() {
  const required = [
    'NEXTAUTH_SECRET',
    'NEXTAUTH_URL',
    'MONGODB_URI',
    'DB_NAME'
  ]

  for (const var_name of required) {
    if (!process.env[var_name]) {
      console.warn(`⚠️  ${var_name} is not set. Using fallback value.`)
    }
  }

  // In production, we should throw an error for missing required vars
  if (process.env.NODE_ENV === 'production') {
    for (const var_name of required) {
      if (!process.env[var_name]) {
        throw new Error(`${var_name} is required in production`)
      }
    }
  }
} 