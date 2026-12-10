import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import db from './db.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const migrationsFolder = path.join(
    __dirname,
    '../migrations'
)

export default function runMigrations() {

    // Create migration tracking table
    db.exec(`
        CREATE TABLE IF NOT EXISTS migrations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            executed_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    `)

    // Get migration files in order
    const files = fs.readdirSync(migrationsFolder)
        .filter(file => file.endsWith('.sql'))
        .sort()

    for (const file of files) {

        // Check whether migration already ran
        const existing = db.prepare(`
            SELECT id FROM migrations
            WHERE name = ?
        `).get(file)

        if (existing) {
            console.log(`Already migrated: ${file}`)
            continue
        }

        console.log(`Running migration: ${file}`)

        const sql = fs.readFileSync(
            path.join(migrationsFolder, file),
            'utf8'
        )

        try {

            db.exec('BEGIN')

            // Execute migration
            db.exec(sql)

            // Record successful migration
            db.prepare(`
                INSERT INTO migrations (name)
                VALUES (?)
            `).run(file)

            db.exec('COMMIT')

            console.log(`Migration completed: ${file}`)

        } catch (err) {

            db.exec('ROLLBACK')

            console.error(`Migration failed: ${file}`, err)

            throw err
        }
    }
}