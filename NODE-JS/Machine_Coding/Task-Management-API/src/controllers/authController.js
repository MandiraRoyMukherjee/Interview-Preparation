const authService = require("../services/authService");

const {
  successResponse,
  errorResponse,
} = require("../utils/response");


const signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user= await authService.signUp(name, email, password);

    return successResponse(res, user, "User registered successfully");
    } catch (error) {
    return errorResponse(res, error.message, 400);
    }


  }

  const login = async (req, res) => {
  try {
    const result = await authService.login(req.body);

    return successResponse(
      res,
      result,
      "Login successful"
    );
  } catch (error) {
    return errorResponse(res, error.message, 401);
  }
};

module.exports = {
  signUp,
  login,
};


