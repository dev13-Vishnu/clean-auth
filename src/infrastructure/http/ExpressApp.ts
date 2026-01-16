import type { Express } from "express";
import cors from 'cors';
import express from 'express';
import { InMemoryUserRepository } from "../db/InMemoryUserRepository.js";
import { RegisterUser } from "../../application/use-cases/RegisterUser.js";
import { LoginUser } from "../../application/use-cases/LoginUser.js";
import { AuthController } from "../../presentation/controllers/AuthController.js";
import { createAuthRoutes } from "../../presentation/routes/auth.routes.js";

export function createExpressApp(): Express {

    console.log('[APP] Creating express app');

    const app = express ();
    app.use(cors({
        origin: 'http://localhost:5173',
        credentials: true
    }))

    console.log('[APP] Registering middleware');

    app.use(express.json());

    console.log('[APP] Creating repository');
    const userRepository = new InMemoryUserRepository();

    console.log('[APP]  Creating use cases');
    const registerUser = new RegisterUser(userRepository);
    const loginUser = new LoginUser(userRepository);

    console.log('[APP] Creating controller')
    const authController = new AuthController(
        registerUser, 
        loginUser
    );
    
    console.log('[APP] Registering routes');
    app.use(
        '/auth',
        createAuthRoutes(authController)
    );

    console.log('[APP] setup compleate')
    return app;
}