'use server';

import { cookies } from 'next/headers';
import { z } from 'zod';

import { actionClient } from '../../shared/actions/action-client';

const inputSchema = z.object({
    email: z.string(),
    password: z.string(),
});

// API base URL (adjust for your environment)
const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

async function login(params: { email: string; password: string }) {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
    });

    return {
        status: response.status,
        data: await response.json(),
    };
}

export const loginAction = actionClient
    .inputSchema(inputSchema)
    .action(async ({ parsedInput }) => {
        const { email, password } = parsedInput;

        const response = await login({ email, password });

        if (response.status === 400) {
            throw new Error('STATUS_400');
        }
        if (!response.data.success) {
            throw new Error(response.data.message ?? 'Login failed');
        }

        const { accessToken, refreshToken, user } = response.data.data;

        // Set cookies from response
        const cookieStore = await cookies();

        cookieStore.set('accessToken', accessToken, {
            httpOnly: true,
            path: '/',
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            maxAge: 15 * 60, // 15 minutes
        });

        cookieStore.set('refreshToken', refreshToken, {
            httpOnly: true,
            path: '/',
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7 * 24 * 60 * 60, // 7 days
        });

        return { user };
    });
