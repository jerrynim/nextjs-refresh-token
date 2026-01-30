'use server';

import { cookies } from 'next/headers';

import { actionClient } from '../../shared/actions/action-client';

// API base URL (adjust for your environment)
const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

async function logout(refreshToken: string | undefined) {
    const response = await fetch(`${API_BASE_URL}/api/auth/logout`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
    });

    return {
        status: response.status,
        data: await response.json(),
    };
}

export const logoutAction = actionClient.action(async () => {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get('refreshToken')?.value;

    // Call API to invalidate refresh token on server
    await logout(refreshToken);

    // Clear cookies
    cookieStore.delete('accessToken');
    cookieStore.delete('refreshToken');

    return { success: true };
});
