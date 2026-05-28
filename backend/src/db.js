import mysql from 'mysql2/promise'
import './env.js'

const dbConfig = {
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
}

console.log('[DB] MySQL config loaded', {
  host: dbConfig.host,
  user: dbConfig.user,
  database: dbConfig.database,
  passwordSet: Boolean(dbConfig.password),
})

export const pool = mysql.createPool(dbConfig)

export async function testConnection() {
  let connection
  try {
    connection = await pool.getConnection()
    await connection.ping()
    console.log('[DB] MySQL connection established')
  } catch (error) {
    console.error('[DB] MySQL connection failed:', error.message)
    throw error
  } finally {
    connection?.release()
  }
}

export async function query(sql, params = []) {
  try {
    const [rows] = await pool.execute(sql, params)
    return rows
  } catch (error) {
    console.error('[DB] Query failed:', error.message)
    throw error
  }
}
