import { z } from "zod";

import { signupSchema } from "./signup/signupSchema.js";
import { signinSchema } from "./signin/signinSchema.js";

import { requestSignupOtpSchema } from "./signup/requestSignupOtpSchema.js";
import { requestSigninOtpSchema } from "./signin/requestSigninOtpSchema.js";
import { requestOtpSchema } from "./requestOtpSchema.js";

import { clientMessageSchema } from "./ws/clientMessage/clientMessageSchema.js";

import { serverMessageSchema } from "./ws/serverMessage/serverMessageSchema.js";

export type ClientMessage = z.infer<typeof clientMessageSchema>;

export type ServerMessage = z.infer<typeof serverMessageSchema>;

export type SignupInput = z.infer<typeof signupSchema>;

export type SigninInput = z.infer<typeof signinSchema>;

export type RequestSignupOtpInput = z.infer<typeof requestSignupOtpSchema>;

export type RequestSigninOtpInput = z.infer<typeof requestSigninOtpSchema>;

export type RequestOtpInput = z.infer<typeof requestOtpSchema>;
