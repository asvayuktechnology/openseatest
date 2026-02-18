import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
     const cookies = request.cookies.get('authToken')
    // console.log('middleware', cookies)
    if (!cookies) {
        return NextResponse.redirect(new URL('/login', request.url))
    }
     // return NextResponse.redirect(new URL('/login', request.url))
}

export const config = {
     matcher: ['/admin/:path*', '/user/:path*'],
     } 