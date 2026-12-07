"use server"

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


    if (!email || email === "") {
        return { status: false, msg: "Email is required" }
    }
    if (!password || password === "") {
        return { status: false, msg: "Password is required" }
    }


    try {
        await dbConnect();

        const checkEmail = await profileAdmin.findOne({ email });
        if (!checkEmail) {
            return { status: false, msg: "Email or Password not match!" }
        }

        const checkPass = bcrypt.compareSync(password, checkEmail.password);
        if (!checkPass) {
            return { status: false, msg: "Email or Password not match!" }
        }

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
        // httpOnly: true,
        // secure: process.env.NODE_ENV === "production",
        // sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7,
        // path: "/",
    });

    redirect("/admin");
}