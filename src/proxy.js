import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export default function proxy(req) {
    const currentPath = req.nextUrl.pathname;
    const token = req.cookies.get("admin_token")?.value;

    if (currentPath.startsWith("/admin")) {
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

}

export const config = {
    matcher: ["/admin/:path*"],
};