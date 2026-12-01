import { NextFunction, Request, RequestHandler, Response } from 'express'
import { z } from 'zod';
import { sendResponse } from '../utils/sendResponse';

export const validateRequest = (schema: z.ZodType): RequestHandler => {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.body);
        
        if(!result.success){
            return sendResponse(res, {
                statusCode: 400,
                success: false,
                message: "validation failure",
                error: result.error.issues
            });
        }
        req.body = result.data;
        next();
    }
}