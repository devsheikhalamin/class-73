"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const auth_services_1 = require("./auth.services");
const login = (0, catchAsync_1.default)(async (req, res, next) => {
    const data = await auth_services_1.authServices.login(req.body, res);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: "user logged in Sacssfully",
        data,
    });
});
const me = (0, catchAsync_1.default)(async (req, res, next) => {
    const data = await auth_services_1.authServices.me(req, res);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: "user is logged in me ",
        data,
    });
});
const logout = (0, catchAsync_1.default)(async (req, res, next) => {
    res.clearCookie("accessToken");
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: "user is logged out Sacssfully ",
    });
});
const sendOtp = (0, catchAsync_1.default)(async (req, res, next) => {
    const otpSend = await auth_services_1.authServices.sendOtp(req, res);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "Sacssfully",
        message: "otp send Sacssfully ",
    });
});
exports.authController = {
    login,
    me,
    logout,
    sendOtp,
};
//# sourceMappingURL=auth.controller.js.map