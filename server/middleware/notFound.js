import { errorResponse } from "../utils/response.js"
export default function notFound(req, res, next) {

    // res.status(404).json({
    //     error: `Cannot ${req.method} ${req.originalUrl}`
    // })
    errorResponse(res, `Cannot ${req.method} ${req.originalUrl}`, 404)

}
