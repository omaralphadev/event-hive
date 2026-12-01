import dotenv from 'dotenv'
dotenv.config();


export const config = {
    port: Number(process.env.PORT) || 8000,
    databaseUrl: process.env.DATABASE_URL,
    jwt_secret: process.env.JWT_SECRET || "eventhivefirst",
    refresh_secret: process.env.REFRESH_SECRET || "eventhivefirstrefresh"
} 

