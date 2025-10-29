import type { Request, Response } from "express";
import { IAuth } from "./auth.interface";
import bcrypt from "bcryptjs";
import { User } from "../user/user.model";
import { createAccessToken, createShortAccessToken, verifyAccessToken } from "../../utils/accessToken";
import { generateOtp } from "../../utils/generateOtp";

const login = async (payload: IAuth, res: Response) => {
    const { email, password } = payload;


    const isUserExist = await User.findOne({ email: email })


    if (!isUserExist) {

        res.status(400).json({
            status: "error",
            message: "email not fount"
        })
    }

    const isPasswordMatch = await bcrypt.compare(password, (isUserExist?.password as string));

    if (!isPasswordMatch) {

        res.status(400).json({
            status: "error",
            message: "Password not fount"
        })
    }


    const tokenPayload = {
        name: isUserExist?.name,
        email: isUserExist?.email,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium,

    }

    const accessToken = createAccessToken(tokenPayload)

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    })

    return {
        accessToken,
    };
}


const me = async (req: Request, res: Response) => {
    const isAccessToken = req.cookies.accessToken;

    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "user is not logged in",
        })
    }


    const isVerify = verifyAccessToken(isAccessToken)

    return isVerify;

}

const sendOtp = async (req: Request, res: Response) => {

    const user = await User.findOne({ email: req.body.email });


    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist",
        })
    }

    // set email to this user document

    const updatedUser = await User.updateOne(
        { email: user?.email },
        { $set: { otp: generateOtp() } }
    )


    const accessToken = createShortAccessToken({
        email: user?.email,
    })

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    })

    return {
        accessToken,
    };
}







export const authServices = {
    login,
    me,
    sendOtp,
}