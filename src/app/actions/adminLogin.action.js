"use server"

import { reserveLoginAttempt } from "@/lib/loginRateLimit";
import dbConnect from '@/lib/connection';
import profileAdmin from '@/models/profile';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { redirect } from "next/navigation";


export async function adminLoginAction(prev, formData) {
    const email = formData.get("email");
    const password = formData.get("password");
    let token;


    if (typeof email !== "string" || !email.trim()) {
        return { status: false, msg: "Email is required" }
    }
    if (typeof password !== "string" || !password) {
        return { status: false, msg: "Password is required" }
    }


    try {
        const attempt = await reserveLoginAttempt("admin");
        if (!attempt) return { status: false, msg: "Too many attempts. Please try again later." };

        await dbConnect();
        const checkEmail = await profileAdmin.findOne({ email });
        if (!checkEmail || !bcrypt.compareSync(password, checkEmail.password)) {
            if (attempt.lastAttempt) {
                return { status: false, msg: "5 failed attempts. Try again in 15 minutes." };
            }
            return { status: false, msg: "Email or Password not match!" }
        }
        await attempt.reset();

        // Create token;
        token = jwt.sign(
            {
                id: checkEmail._id.toString(),
                name: checkEmail.name,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

    } catch (err) {
        return { status: false, msg: "Something went wrong" + err.message }
    }


    const cookieStore = await cookies();

    cookieStore.set("admin_token", token, {
        httpOnly: true,
        // secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
    });

    redirect("/iamadmin");
}
