import React, { useState } from "react";
import { loginUser } from "../api/auth";

export function Login () {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(e:React.FormEvent) {
        e.preventDefault();

        try {
            const user = await loginUser(email, password);
            setMessage(`Logged in as: ${user.email}`);
        } catch (error) {
            setMessage((error as Error).message);
        }
    }

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    placeholder="Email"
                    value={email}
                    onChange= {e=> setEmail(e.target.value)}
                />

                <input 
                    placeholder="Password"
                    value={password}
                    onChange= {e=> setPassword(e.target.value)}
                />

                <button
                    type="submit"
                >
                    Login
                </button>

            </form>
            <p>{message}</p>
        </div>
    )
}