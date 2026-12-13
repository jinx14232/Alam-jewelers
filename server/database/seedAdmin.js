import bcrypt from 'bcrypt'
import db from './db.js'
import 'dotenv/config'

const seedAdmin = async () => {
    const phone = '03209799489'
    const password = process.env.ADMIN_PASSWORD

    if (!password)
        throw new Error('ADMIN_PASSWORD is missing')

    db.exec('BEGIN TRANSACTION')
    try {
        const hashedPassword = await bcrypt.hash(password, 12)
        db.prepare(`
            INSERT INTO admin (phone, password)
            VALUES (?, ?)
        `).run(phone, hashedPassword)
        console.log('Admin created!')
        db.exec('COMMIT')
    } catch (e) {
        db.exec('ROLL BACK')
        console.log('error occured!', e)
    }

}
seedAdmin()