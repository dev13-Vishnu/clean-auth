import type { User } from "../../domain/entities/User.js";
import type { UserRepository } from "../../domain/repositories/UserRepository.js";

export class LoginUser {
    private readonly userRepository : UserRepository;

    constructor (userRepository: UserRepository) {
        this.userRepository= userRepository;
    }

    async execute (email: string, passwordHash: string): Promise <User> {
        const user = await this.userRepository.findByEmail(email);

        if(!user) {
            throw new Error ('Invalid credentials');
        }

        if(user.passwordHash !== passwordHash ) {
            throw new Error ('Invalid credentials');
        }

        return user;
    }
}