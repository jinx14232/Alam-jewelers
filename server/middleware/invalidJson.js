import { errorResponse } from "../utils/response.js"

export default function handleInvalidJson(err, req, res, next) {

    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {

        // return res.status(400).json({
        //     error: 'Invalid JSON request body'
        // })
        errorResponse(res, 'Invalid JSON request body', 400)


    }

    next(err)
}