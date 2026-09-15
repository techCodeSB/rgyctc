import { NextResponse as res, NextRequest as req } from "next/server";
import profileModel from "@/models/profile";
import dbConnect from "@/lib/connection";
import bcrypt from "bcryptjs";


export async function POST(req) {
    try {
        await dbConnect();

        const { currentPassword, newPassword } = await req.json();

        if (!currentPassword || !newPassword) {
            return res.json({ err: "Required fields are empty!" }, { status: 500 })
        }

        // Get Current Password
        const profile = await profileModel.findOne({});
        const currentHash = profile.password;

        // Compare Password
        const check = bcrypt.compareSync(newPassword, currentHash);
        if (!check) {
            return res.json({ err: "Current password is invalid" }, { status: 500 })
        }

        // Generate new hash
        const newHash = bcrypt.hashSync(newPassword, 10);

        // Store password
        const updatePass = await profileModel.updateOne({}, {
            $set: {
                password: newHash
            }
        })

        if(updatePass.modifiedCount === 0){
            return res.json({ err: "Password not update, something went wrong" }, { status: 500 })
        }

        return res.json({ msg: "Password change successfully" }, { status: 200 });
        
    } catch (err) {
        return res.json({ success: false, error: "Something went wrong" }, { status: 500 });
    }
}