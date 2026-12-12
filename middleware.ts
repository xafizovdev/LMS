import { NextRequest, NextResponse } from "next/server";

/**
 * Middleware for authentication and route protection
 */

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Check if user is authenticated
    // In localStorage-based auth, we can't check server-side
    // So we'll handle this client-side with redirects
    // This middleware is mainly for future expansion with real auth

    // For now, we'll just pass through
    // Client-side components will handle auth checks
    return NextResponse.next();
}

// Configure which paths to run middleware on
export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public folder
         */
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    ],
};
