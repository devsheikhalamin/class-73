import type { Request, Response } from "express";
import { IAuth } from "./auth.interface";
export declare const authServices: {
    login: (payload: IAuth, res: Response) => Promise<{
        accessToken: string;
    }>;
    me: (req: Request, res: Response) => Promise<string | import("jsonwebtoken").JwtPayload>;
    sendOtp: (req: Request, res: Response) => Promise<{
        accessToken: string;
    }>;
};
//# sourceMappingURL=auth.services.d.ts.map