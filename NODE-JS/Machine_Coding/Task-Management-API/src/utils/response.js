const successResponse = (res, data, message = "Success", statusCode = 200) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data
    });
};

const errorResponse = (res, message = "Something went wrong", status = 500) => {
    return res.status(status).json({
        success: false,
        message,
    });
};

module.exports = {
    successResponse,
    errorResponse
};