import expres from "express"
import type { Router } from "express"
import AuthenticationController from "./controller.js"

export const authRouter: Router = expres.Router()

const authController = new AuthenticationController()

authRouter.post('/sign-up', authController.handleSignup.bind(authController))