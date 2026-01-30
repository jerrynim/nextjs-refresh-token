import { NextRequest, NextResponse } from 'next/server';

// Mock user data
export const MOCK_USER = {
  id: 'user-1',
  email: 'test@example.com',
  password: 'password123',
  name: 'Test User',
};



export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Generate tokens
    const accessToken = "accessToken"
    const refreshToken = "refershToken"

    // Return tokens in response body (no cookie setting here)
    return NextResponse.json({
      success: true,
      data: {
        accessToken,
        refreshToken,
        user: {
          id: MOCK_USER.id,
          email: MOCK_USER.email,
          name: MOCK_USER.name,
        },
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
