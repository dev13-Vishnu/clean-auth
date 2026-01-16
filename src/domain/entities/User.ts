// src/domain/entities/User.ts

export class User {
    public readonly id: string;
    public readonly email: string;
    public readonly passwordHash: string;  
    
    constructor( id: string, email: string, passwordHash: string) 
    {
        this.id = id;
        this.email = email;
        this.passwordHash = passwordHash;
    }
}
