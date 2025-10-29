"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authServices = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_model_1 = require("../user/user.model");
const accessToken_1 = require("../../utils/accessToken");
const generateOtp_1 = require("../../utils/generateOtp");
const login = async (payload, res) => {
    const { email, password } = payload;
    const isUserExist = await user_model_1.User.findOne({ email: email });
    if (!isUserExist) {
        res.status(400).json({
            status: "error",
            message: "email not fount"
        });
    }
    const isPasswordMatch = await bcryptjs_1.default.compare(password, isUserExist?.password);
    if (!isPasswordMatch) {
        res.status(400).json({
            status: "error",
            message: "Password not fount"
        });
    }
    const tokenPayload = {
        name: isUserExist?.name,
        email: isUserExist?.email,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium,
    };
    const accessToken = (0, accessToken_1.createAccessToken)(tokenPayload);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });
    return {
        accessToken,
    };
};
const me = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "user is not logged in",
        });
    }
    const isVerify = (0, accessToken_1.verifyAccessToken)(isAccessToken);
    return isVerify;
};
const sendOtp = async (req, res) => {
    const user = await user_model_1.User.findOne({ email: req.body.email });
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user does not exist",
        });
    }
    // set email to this user document
    const updatedUser = await user_model_1.User.updateOne({ email: user?.email }, { $set: { otp: (0, generateOtp_1.generateOtp)() } });
    const accessToken = (0, accessToken_1.createShortAccessToken)({
        email: user?.email,
    });
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });
    return {
        accessToken,
    };
};
exports.authServices = {
    login,
    me,
    sendOtp,
};
//# sourceMappingURL=auth.services.js.map