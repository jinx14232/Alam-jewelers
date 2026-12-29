import express from "express"
import db from "../../database/db.js"
import { successResponse, errorResponse } from '../../utils/response.js'
import { authMiddleware } from "../../middleware/authMiddleware.js"
import authRoutes from '../auth/authRoutes.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';
import { env } from "../../config/env.js"

const rounter = express.Router()

rounter.use('/auth', authMiddleware, authRoutes)

rounter.post('/login', async (req, res) => {
    try {
        const { phone, password } = req.body

        if (!phone || !password) {
            return errorResponse(res, 'Email and password are required', 400)
        }

        const admin = db.prepare(`SELECT * FROM admin WHERE phone = ?`).get(phone)
        if (!admin) {
            return errorResponse(res, 'Invalid email or password, admin not found', 401)
        }

        const isMatch = await bcrypt.compare(password, admin.password)

        if (!isMatch) {
            return errorResponse(res, 'Invalid email or password', 401)
        }

        const token = jwt.sign(
            { id: admin.id, name: admin.name },
            env.jwt.secret,
            { expiresIn: env.jwt.expires_in }
        )

        res.cookie('adminToken', token, {
            httpOnly: true,
            secure: env.isProduction,
            sameSite: env.isProduction ? 'none' : 'lax',
            maxAge: 2 * 60 * 60 * 1000
        })
        return successResponse(res, 'Login successful', { id: admin.id, name: admin.name }, 200)

    } catch (error) {
        console.log('error ', error)
        return errorResponse(res, error.message || 'Something went wrong', 500)
    }
})

rounter.post('/logout', (req, res) => {
    res.clearCookie('adminToken', {
        httpOnly: true,
        secure: env.isProduction,
        sameSite: env.isProduction ? 'none' : 'lax'
    });

    return successResponse(res, 'Logged out successfully', null, 200)
})

export default rounter