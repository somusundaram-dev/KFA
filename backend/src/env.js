import dotenv from 'dotenv'

dotenv.config()

const requiredEnv = [
  'DB_HOST',
  'DB_PORT',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME',
  'JWT_SECRET',
]

export function getAllowedOrigins() {
  return (process.env.CORS_ORIGIN || process.env.FRONTEND_URL || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
}

export function validateEnv() {
  const missing = requiredEnv.filter((key) => !process.env[key])
  const hasAllowedOrigin = getAllowedOrigins().length > 0

  if (!hasAllowedOrigin) {
    missing.push('FRONTEND_URL or CORS_ORIGIN')
  }

  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`)
  }
}
