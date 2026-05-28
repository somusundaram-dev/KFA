import cors from 'cors'
import express from 'express'
import authRoutes from './routes/auth.js'
import crudRoutes from './routes/crud.js'
import { testConnection } from './db.js'
import { getAllowedOrigins, validateEnv } from './env.js'
import imageRoutes from './routes/images.js'
import publicRoutes from './routes/public.js'
import uploadRoutes from './routes/uploads.js'

const app = express()
const PORT = process.env.PORT || 5000
const allowedOrigins = getAllowedOrigins()

validateEnv()

app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true)
    if (allowedOrigins.includes(origin)) return callback(null, true)

    const error = new Error('Not allowed by CORS')
    error.statusCode = 403
    return callback(error)
  },
  credentials: true,
}))
app.use(express.json())
app.use('/uploads', express.static('uploads'))

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'KFA ERP API' }))
app.use('/api/auth', authRoutes)
app.use('/api/public', publicRoutes)
app.use('/api/uploads', uploadRoutes)
app.use('/api', imageRoutes)
app.use('/api', crudRoutes)

app.use((error, _req, res, _next) => {
  console.error(error)
  if (error.message === 'Not allowed by CORS') {
    return res.status(403).json({ message: 'CORS policy does not allow this origin' })
  }
  res.status(error.statusCode || 500).json({ message: 'Server error', detail: error.message })
})

testConnection()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch(() => {
    process.exit(1)
  })
