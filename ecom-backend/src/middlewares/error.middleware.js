function errorMiddleware(err,req,res,next) {
    
    const statusCode = err.statusCode || 500
    const message = err.message || "Internal server error"

    res.status(statusCode).json(
        {
            statusCode: statusCode,
            message: message,
            errors : err.errors || [],
            success: false
        }
    )
}

export default errorMiddleware