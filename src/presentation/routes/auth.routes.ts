import { Router, type Request, type Response } from "express";
import type { AuthController } from "../controllers/AuthController.js";

export function createAuthRoutes (controller: AuthController):Router {
    console.log('[ROUTES] Creating auth routes');

    const router = Router();

    router.post('/register', (req: Request, res: Response) => {
        console.log('[ROUTES] POST /auth/register');
        controller.register(req,res);
    });
    router.post ('/login', (req: Request, res: Response) => {
        console.log('[ROUTES] POST /auth/login');
        controller.login(req,res);
    })
    return router;
}