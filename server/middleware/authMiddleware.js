
import jwt from 'jsonwebtoken';
import { errorResponse } from '../utils/response.js'
import db from '../database/db.js';
import { env } from '../config/env.js';

export function authMiddleware(req, res, next) {
    try {
        const token = req.cookies?.adminToken;

        if (!token) {
            return errorResponse(res, 'Authentication required', 401)
        }

        const decoded = jwt.verify(
            token,
            env.jwt.secret
        )

        const admin = db.prepare(
            'SELECT id FROM admin WHERE id = ?'
        ).get(decoded.id)

        if (!admin) {
            return errorResponse(res, 'Admin account not found', 401)
        }

        req.admin = decoded;

        next();

    } catch (error) {
        return errorResponse(res, 'Invalid or expired session', 401)
    }
}
