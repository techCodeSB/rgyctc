import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export default function proxy(req) {
    const currentPath = req.nextUrl.pathname;
    const token = req.cookies.get("admin_token")?.value;
    const centerToken = req.cookies.get("center_token")?.value;


    if (currentPath.startsWith("/admin")) {
        console.log("PATH:", currentPath);
    console.log("COOKIE HEADER:", req.headers.get("cookie"));
    console.log("ADMIN TOKEN:", !!token);
        if (currentPath === "/admin/login") {
            if (!token) {
                return NextResponse.next();
            }

            try {
                jwt.verify(token, process.env.JWT_SECRET);
                return NextResponse.redirect(
                    new URL("/admin", req.url)
                );
            } catch (error) {
                return NextResponse.next();
            }
        }

        if (!token) {
            return NextResponse.redirect(
                new URL("/admin/login", req.url)
            );
        }

        try {
            jwt.verify(token, process.env.JWT_SECRET);
            return NextResponse.next();
        } catch (error) {
            return NextResponse.redirect(
                new URL("/admin/login", req.url)
            );
        }
    }

    // ==================================================================
    // Center Login
    // ===================================================================
    if (currentPath.startsWith("/my-center")) {
        if (currentPath === "/my-center/login") {
            if (!centerToken) {
                return NextResponse.next();
            }

            try {
                jwt.verify(centerToken, process.env.CENTER_SECRET);
                return NextResponse.redirect(
                    new URL("/my-center", req.url)
                );
            } catch (error) {
                return NextResponse.next();
            }
        }

        if (!centerToken) {
            return NextResponse.redirect(
                new URL("/my-center/login", req.url)
            );
        }

        try {
            const centerData = jwt.verify(centerToken, process.env.CENTER_SECRET);

            const requestHeaders = new Headers(req.headers);

            requestHeaders.set("x-center-id", centerData.id);

            return NextResponse.next({
                request: {
                    headers: requestHeaders
                }
            });
        } catch (error) {
            return NextResponse.redirect(
                new URL("/my-center/login", req.url)
            );
        }
    }

}

export const config = {
    matcher: [
        "/admin/:path*",
        "/my-center/:path*"
    ],
};