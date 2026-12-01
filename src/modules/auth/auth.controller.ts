import { NextFunction, Request, Response } from "express";
import { userSignUp, userLogIn } from './auth.service';
import { sendResponse } from "../../utils/sendResponse";

export const userSignUpController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await userSignUp(req.body);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};


export const userLogInController = async (req: Request, res: Response) => {

try {
    const result = await userLogIn(req.body);
    const {refreshToken} = result;
    

    res.cookie("refreshToken", refreshToken, {
        secure: false,
        httpOnly: true,
        sameSite: "lax",
        path: '/',
        domain: "localhost"
    });

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Login successful",
        data: {
            token: result.accessToken,
            user: result.user
        }
    });

} catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: error?.message,
    });
}


}


// export {userSignUpController, userLogInController}