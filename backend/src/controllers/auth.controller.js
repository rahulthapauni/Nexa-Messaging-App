import { asyncHandler } from "../middlewares/asyncHandler.middleware.js";
import { loginSchema, registerSchema } from "../validators/auth.validator.js";
import { loginService, registerService } from "../services/auth.service.js";
import { clearJwtAuthCookie, setJWTAuthCookie } from "../utils/cookie.js";
import { HTTPSTATUS } from "../config/http.config.js";
export const registerController = asyncHandler(async (req, res) => {
  const body = registerSchema.parse(req.body);
  const user = await registerService(body);
  const userId = user._id;
  return setJWTAuthCookie({
    res,
    userId,
  })
    .status(HTTPSTATUS.CREATED)
    .json({
      message: "User created and Login successfully",
      user,
    });
});
export const loginController = asyncHandler(async (req, res) => {
  const body = loginSchema.parse(req.body);
  const user = await loginService(body);
  const userId = user._id;
  return setJWTAuthCookie({
    res,
    userId,
  })
    .status(HTTPSTATUS.CREATED)
    .json({
      message: "User Login successfully",
      user,
    });
});
export const logoutController = asyncHandler(async (req, res) => {
  return clearJwtAuthCookie(res).status(HTTPSTATUS.OK).json({
    message: "User logged out successfully",
  });
});
export const authStatusController = asyncHandler(async (req, res) => {
  const user = req.user;
  return res.status(HTTPSTATUS.OK).json({
    message: "Authenticated user",
    user,
  });
});
