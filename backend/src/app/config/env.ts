
import dotenv from "dotenv";

dotenv.config();

type EnvType = {
    PORT: string,
    DB_URI: string
}

const envFUll = (): EnvType => {
    const requireVers: string[] = [
        "PORT",
        "DB_URI"
    ];
    requireVers.forEach((key: string) => {
        if (!process.env[key]) {
            throw new Error(`missing required environment variable ${key}`);
        }
    })
    return {
        PORT: process.env.PORT as string,
        DB_URI: process.env.DB_URI as string,
    }
}

export const envVars = envFUll();