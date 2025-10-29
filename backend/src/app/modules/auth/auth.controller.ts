import httpStatus from 'http-status-codes';
import { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { authServices } from './auth.services';



const login = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const data = await authServices.login(req.body, res)
    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "user logged in Sacssfully",
        data,

    });
});


const me = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const data = await authServices.me(req, res)
    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "user is logged in me ",
        data,

    });
});

const logout = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    res.clearCookie("accessToken");
    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "user is logged out Sacssfully ",


    });
})

const sendOtp = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const otpSend = await authServices.sendOtp(req, res)

    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "otp send Sacssfully ",


    });
})




export const authController = {
    login,
    me,
    logout,
    sendOtp,
}