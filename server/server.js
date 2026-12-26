import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import db from './database/db.js'
import adminRoutes from './routes/admin/adminRoutes.js'
import clientRoutes from './routes/client/clientRoutes.js'
import { successResponse, errorResponse } from './utils/response.js'
import notFound from './middleware/notFound.js'
import handleInvalidJson from './middleware/invalidJson.js'
import errorHandler from './middleware/errorHandler.js'
import runMigrations from './database/migrate.js'
import cookieParser from 'cookie-parser'

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(cookieParser())
app.use(handleInvalidJson)
app.use(express.urlencoded({ extended: true }))
app.use(cors({
    origin: ['http://localhost:5173',
        'http://localhost:5174',
        'https://0mlxmjxd-5173.inc1.devtunnels.ms',
        'https://0mlxmjxd-5174.inc1.devtunnels.ms'
    ],
    credentials: true
}))

// runMigrations()

app.get('/', (req, res) => {
    res.send(`<h1>Server</>`)
})

app.use('/admin', adminRoutes)
app.use('/client', clientRoutes)
app.get('/rawCategories', (req, res) => {

    try {
        const categories = db.prepare(`
            SELECT * FROM categories
        `).all()
        return successResponse(res, "Fetched Raw Categories", categories)

    } catch (error) {
        console.log(error)
        return errorResponse(res, "Failed Fetched Raw Categories")

    }

})

app.get('/businessSettings', (req, res) => {
    try {
        const rows = db.prepare(`
            SELECT setting_key, setting_value from business_settings
        `).all()

        const settings = Object.fromEntries(
            rows.map(({ setting_key, setting_value }) => [
                setting_key,
                setting_value
            ])
        )

        return successResponse(res, "Business Settings", settings)

    } catch (error) {
        console.log(error)
        return errorResponse(res, "Failed Business Settings")
    }
})

app.get('/genderCategories', (req, res) => {

    const audience = req.query.gender

    if (!audience)
        return errorResponse(res, "No gender provided!", 400)

    try {
        const categories = db.prepare(`
            SELECT name, id FROM categories where audience = ?
        `).all(audience)

        return successResponse(res, "Fetched gender Category", categories)

    } catch (error) {
        console.log(error)
        return errorResponse(res, "Failed Fetched gender Categories")
    }
})
app.get('/metals', (req, res) => {
    try {

        const metals = db.prepare(`
            SELECT * FROM metals
        `).all()

        return successResponse(res, "Fetched Metals", metals)

    } catch (error) {
        console.error(error)
        return errorResponse(res, "Failed to fetch metals!")

    }
})

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, () => {
    console.log("server is active")
})