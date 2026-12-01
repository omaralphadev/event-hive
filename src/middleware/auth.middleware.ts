import { Request, Response, NextFunction } from "express";
import { AppError } from "../error/appError";
import jwt from "jsonwebtoken";
import { config } from "../config/env";
import { z } from "zod";


const authUserSchema = z.object({
    id: z.number(),
    name: z.string(),
    email: z.email(),
    role: z.string()
});
export type AuthUser = z.infer<typeof authUserSchema>;


export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw new AppError("missing or invalid token", 401);
  }
  const parts = authHeader.trim().split(" ");

  let authToken: string;

  if (parts.length === 2 && parts[0].toLowerCase() === "bearer") {
    authToken = parts[1];
  } else if (parts.length === 1) {
    authToken = parts[0];
  } else {
    throw new AppError("missing or invalid token", 401);
  }

  if (!authToken) {
    throw new AppError("missing or invalid token", 401);
  }

  try {
    const decode = jwt.verify(authToken, config.jwt_secret);

    if (decode) {
      const validatedUser = authUserSchema.parse(decode);
      req.user = validatedUser;
      next();
    }
  } catch (error) {
    throw new AppError("missing or invalid token", 401);
  }
};
