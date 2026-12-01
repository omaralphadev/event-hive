import { loginPayload, signUpPayload } from "../../types/auth.types";
import bcrypt from "bcrypt";
import { AppError } from "../../error/appError";
import {config} from "../../config/env"
import { createUser, findExistingEmail } from "./auth.repository";
import jwt from 'jsonwebtoken'

export const userSignUp = async (payload: signUpPayload) => {
  const { name, email, password, role } = payload;

  const hashedPassword = await bcrypt.hash(password, 10);

  const emailExists = await findExistingEmail(email);
  if (emailExists) {
    throw new AppError("email already registered", 409);
  }

  const result = await createUser(name, email, hashedPassword, role);
  const { password: _, ...withoutPassword } = result;
  return withoutPassword;
};






export const userLogIn = async (payload: loginPayload) => {
    const {email, password} = payload;
    const userExist = await findExistingEmail(email);
    if(!userExist){
        throw new AppError("invalid email or password", 401);
    }

    const matchedPassword =await bcrypt.compare(password, userExist.password);
    if(!matchedPassword){
        throw new AppError("invalid email or password", 401);
    }

    const jwtPayload = {
        id : userExist.id,
        name: userExist.name,
        email: userExist.email,
        role:userExist.role ,
    }

    const accessToken = jwt.sign(jwtPayload, config.jwt_secret, {expiresIn: "1h"});

    const refreshToken = jwt.sign(jwtPayload, config.refresh_secret, {expiresIn: "10d"});

    const {password: _, ...user } = userExist; 
    return { accessToken, refreshToken, user: user }

}