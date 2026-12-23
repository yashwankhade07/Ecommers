class ApiError extends Error{

    constructor(
        statusCode,
        message = "something went wrong",
        errors = []
    ){
        super(message)
        this.statusCode = statusCode
        this.message = message
        this.errors = errors
        this.name = "ApiError"
        Error.captureStackTrace(this, this.constructor)

    }
}

export default ApiError