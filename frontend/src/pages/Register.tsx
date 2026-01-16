import React, { useState } from "react";
import { registerUser } from "../api/auth";

export function Register() {
    const [email, setEmail] = useState('');
    const [passwrod, setPasswrod] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(e:React.FormEvent) {
        e.preventDefault();

        try {
            const user = await registerUser(email, passwrod);
            setMessage(`User created with id: ${user.id}`); 
        } catch (error) {
            setMessage((error as Error).message);
        }
    }
    return (
        <div>
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    placeholder="Email"
                    value={email}
                    onChange={e=>setEmail(e.target.value)}    
                />
                <input 
                    placeholder="Password"
                    value={passwrod}
                    onChange={e=>setPasswrod(e.target.value)}    
                />
                <button 
                    type="submit"
                >
                    Register
                </button>
            
            </form>
            <p>
                    {message}
                </p>
                
        </div>
    )
}