import type { User } from "../../domain/entities/User.js";
import type { UserRepository } from "../../domain/repositories/UserRepository.js";

export class InMemoryUserRepository implements UserRepository{
    private users: User[] = [];

    async findByEmail(email: string): Promise<User | null> {
        console.log('[REPOSITORY] Looking for user by email');
        const user = this.users.find(u=> u.email === email);
        return user?? null;
    }

    async findById(id: string): Promise<User | null> {
        console.log('[REPOSITORY] Looking for user by Id');
        const user = this.users.find(u=> u.id === id);
        return user??null;
    }

    async save(user: User): Promise<void> {
        console.log('[REPOSITORY] Saving user to memory');
        this.users.push(user);
    }
}