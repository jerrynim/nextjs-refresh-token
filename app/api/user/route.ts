import { NextRequest, NextResponse } from 'next/server';


// Mock user data
export const MOCK_USER = {
    id: 'user-1',
    email: 'test@example.com',
    password: 'password123',
    name: 'Test User',
};

export async function GET(request: NextRequest) {
    try {
        const accessToken = request.headers.get("authorization")

        if (!accessToken) {
            return NextResponse.json(
                { success: false, message: 'Internal server error' },
                { status: 401 }
            );
        }

        return NextResponse.json({
            success: true,
            message: 'Logged out successfully',
            data: MOCK_USER
        });
    } catch (error) {
        console.error('Logout error:', error);
        return NextResponse.json(
            { success: false, message: 'Internal server error' },
            { status: 500 }
        );
    }
}
