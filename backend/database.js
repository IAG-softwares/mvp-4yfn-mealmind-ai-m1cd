import Database from 'better-sqlite3'
import { v4 as uuidv4 } from 'uuid'

let db = null

export const initDatabase = () => {
  db = new Database('app.db')
  db.pragma('journal_mode = WAL')


  db.exec(`
    CREATE TABLE IF NOT EXISTS meal (
      id TEXT NOT NULL PRIMARY KEY,
      mealName TEXT NOT NULL,
      mealType TEXT NOT NULL,
      scheduledDate TEXT NOT NULL,
      servings INTEGER NOT NULL,
      cookingTime INTEGER,
      difficulty TEXT,
      dietaryTags TEXT,
      notes TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `)

  db.exec(`
    CREATE TABLE IF NOT EXISTS shoppingitem (
      id TEXT NOT NULL PRIMARY KEY,
      itemName TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      unit TEXT NOT NULL,
      category TEXT NOT NULL,
      estimatedPrice INTEGER,
      priority TEXT,
      store TEXT,
      purchased INTEGER,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `)

  db.exec(`
    CREATE TABLE IF NOT EXISTS inventoryitem (
      id TEXT NOT NULL PRIMARY KEY,
      itemName TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      unit TEXT NOT NULL,
      purchaseDate TEXT NOT NULL,
      expirationDate TEXT,
      location TEXT,
      category TEXT NOT NULL,
      cost INTEGER,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `)

  console.log('Database initialized')
}

export const getDb = () => {
  if (!db) {
    throw new Error('Database not initialized')
  }
  return db
}

export const generateId = () => uuidv4()
