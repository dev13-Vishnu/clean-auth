import { User } from "../../domain/entities/User.js";
import type { UserRepository } from "../../domain/repositories/UserRepository.js";

export class RegisterUser {
    private readonly userRepository: UserRepository;

    constructor (userRepository: UserRepository){
        this.userRepository = userRepository;
    }

    async execute (email: string, passwordHash: string): Promise<User> {
        console.log('[USE CASE] RegesiterUser started');

        console.log('[USE CASE] Checking if user exists');
        const existingUser = await this.userRepository.findByEmail(email);

        if(existingUser) {
            throw new Error('User already exists');
        }

        console.log('[USE CASE] Creating user entity');
        const user = new User (
            crypto.randomUUID(),
            email,
            passwordHash
        )

        console.log('[USE CASE] Saving user');
        await this.userRepository.save(user);

        console.log('[USE CASE] RegisterUser finished');
        return user;
    }
}