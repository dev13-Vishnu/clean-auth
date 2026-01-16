const API_BASE_URL  = 'http://localhost:3000';

export async function registerUser(email:string, password:string) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method:'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({email, password}),
    });

    if(!response.ok) {
        const error = await response.json();
        throw new Error(error.message);
    }
    return response.json();
}

export async function loginUser(email:string, password: string) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({email, password}),
    });

    if(!response.ok) {
        const error = await response.json();
        throw new Error(error.message);
    }
    return response.json();
}