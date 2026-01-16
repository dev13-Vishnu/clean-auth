import type {Request, Response} from 'express';
import type { LoginUser } from "../../application/use-cases/LoginUser.js";
import { RegisterUser } from "../../application/use-cases/RegisterUser.js";

export class AuthController{
    private readonly registerUser : RegisterUser;
    private readonly loginUser: LoginUser;

    constructor (registerUser: RegisterUser, loginUser: LoginUser) {
        this.registerUser = registerUser;
        this.loginUser = loginUser;
    }

    async register (req: Request, res: Response) : Promise<void> {

        console.log('[CONTROLLER] Calling Register request received');
        try {
            const {email, password} = req.body;

            console.log('[CONTROLLER] Callling RegisterUser use case');
            const user = await this.registerUser.execute(
                email,
                password
            );

            console.log('[CONTROLLER] Use case finised, sending response');
            res.status(201).json({
                id: user.id,
                email: user.email,
            });
        } catch (error) {
            res.status(400).json({message: (error as Error).message})
        }
    }
    async login(req: Request, res: Response) : Promise <void> {
        console.log('[CONTROLLER] Calling Login request received');

        try {
            const { email, password } = req.body;

            console.log('[CONTROLLER] Callling LoginUser use case');
            const user = await this.loginUser.execute(
                email, 
                password
            );

            console.log('[CONTROLLER] Use case finised, sending response');
            res.status(200).json({
                id: user.id,
                email: user.email,
            });
        } catch (error) {
            res.status(401).json({message: (error as Error).message})
        }
    }
}