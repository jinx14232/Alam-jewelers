import db from './db.js'

const settings = async () => {

    const data = {
        business_name: 'Alam Jewelers',
        contact_1: '03333867934',
        contact_2: '03135452115',
        contact_3: '03365108126',
        address: 'Shop #7A, Block #7, Bahria Town Phase 7–8, Islamabad',
        instagram_url: '',
        facebook_url: ''
    }

    db.exec('BEGIN TRANSACTION')
    try {
        for (const [key, value] of Object.entries(data)) {
            db.prepare(`
                INSERT INTO business_settings (setting_key, setting_value)
                VALUES (?, ?)
            `).run(key.toString(), value)
        }

        console.log('Settings created!')
        db.exec('COMMIT')
    } catch (e) {
        db.exec('ROLL BACK')
        console.log('error occured!', e)
    }

}
settings()