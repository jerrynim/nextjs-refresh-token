import { NextRequest, NextResponse } from 'next/server';




export async function proxy(request: NextRequest) {
    const url = request.nextUrl.clone();
    const response = NextResponse.rewrite(url);

    // 로그인이 필요한 페이지인 경우에만 인증 검증
    if (!isProtectedRoute(url.pathname)) {
        return response;
    }

    const accessToken = request.cookies.get("accessToken")?.value;
    const refreshToken = request.cookies.get("refreshToken")?.value;

    if (!accessToken && !refreshToken) {
        const loginUrl = url.clone();
        loginUrl.pathname = '/login'

        return NextResponse.redirect(loginUrl);
    }

    return response;
}

const isProtectedRoute = (pathname: string) => {
    if (pathname !== "/login") {
        return true
    }
    return false
}



export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|image|apple-icon.*|icon|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$|sitemap.xml|robots.txt|manifest.*|sw.js|workbox-*|swe-*|worker-*|\\.well-known).*)',
    ],
};
