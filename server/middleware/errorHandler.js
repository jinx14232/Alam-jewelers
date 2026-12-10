import { errorResponse } from "../utils/response.js"

export default function errorHandler(err, req, res, next) {

    console.error('Server Error:', err)

    const status = err.status || 500

    const message = status < 500
        ? err.message
        : 'Internal server error'

    return errorResponse(res, message, status)

}