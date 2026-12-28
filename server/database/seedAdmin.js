import bcrypt from 'bcrypt'
import { env } from '../config/env'

const seedAdmin = async () => {
    const phone = env.admin.phone
    const password = env.admin.password
    const name = env.admin.name

    if (!password)
        throw new Error('ADMIN_PASSWORD is missing')

    db.exec('BEGIN TRANSACTION')
    try {
        const hashedPassword = await bcrypt.hash(password, 12)
        db.prepare(`
            INSERT INTO admin (phone, password, name)
            VALUES (?, ?, ?)
        `).run(phone, hashedPassword, name)
        console.log('Admin created!')
        db.exec('COMMIT')
    } catch (e) {
        db.exec('ROLL BACK')
        console.log('error occured!', e)
    }

}
seedAdmin()