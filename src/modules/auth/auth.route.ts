import { Router } from "express";
import { userLogInController, userSignUpController } from "./auth.controller";
import { validateRequest } from "../../middleware/requestValidation";
import { loginUserSchema, signUpUserSchema } from "./auth.validation";


const router = Router();


router.post('/signup', validateRequest(signUpUserSchema) , userSignUpController);
router.post('/login', validateRequest(loginUserSchema), userLogInController);



export default router;