"use server"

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
        await dbConnect();

        const center = await centerModel.findOne({ centerId: centerId.toUpperCase(), password });
        if (!center) {
            return { status: false, msg: "Center Id or Password is incorrect!" }
        }
        token = jwt.sign({ id: center._id, email: center.email }, process.env.CENTER_SECRET);
    } catch (err) {
        return { status: false, msg: "Something went wrong!" + err }
    }


    const cookieStore = await cookies();

    cookieStore.set("center_token", token);

    redirect("/my-center");
}