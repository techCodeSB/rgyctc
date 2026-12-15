"use server"

import { reserveLoginAttempt } from "@/lib/loginRateLimit";
import dbConnect from "@/lib/connection";
import centerModel from "@/models/center";
import { cookies } from "next/headers";
import jwt from 'jsonwebtoken';
import { redirect } from "next/navigation";


export async function centerLoginAction(prev, formData) {
    const centerId = formData.get("centerId");
    const password = formData.get("password");
    let token;

    if (!centerId) {
        return { status: false, msg: "Enter your Center Id" }
    }
    if (!password) {
        return { status: false, msg: "Enter your Password" }
    }

    try {
        const attempt = await reserveLoginAttempt("center");
        if (!attempt) return { status: false, msg: "Too many attempts. Please try again later." };

        await dbConnect();

        const center = await centerModel.findOne({ centerId: centerId.toUpperCase(), password });
        if (!center) {
            if (attempt.lastAttempt) {
                return { status: false, msg: "5 failed attempts. Try again in 15 minutes." };
            }
            return { status: false, msg: "Center Id or Password is incorrect!" }
        }
        await attempt.reset();
        token = jwt.sign({ id: center._id, email: center.email }, process.env.CENTER_SECRET);
    } catch (err) {
        return { status: false, msg: "Something went wrong!" + err }
    }


    const cookieStore = await cookies();

    cookieStore.set("center_token", token);

    redirect("/my-center");
}