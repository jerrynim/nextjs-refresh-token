import { NextResponse } from 'next/server';


export async function POST() {
  try {
    // const body = await request.json();
    // const { refreshToken } = body;

    // // Remove refresh token from store if exists
    // if (refreshToken) {
    //   removeRefreshToken(refreshToken);
    // }

    return NextResponse.json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
