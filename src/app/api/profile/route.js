import { NextResponse as res, NextRequest as req } from "next/server";
import profileModel from "@/models/profile";
import dbConnect from "@/lib/connection";


export async function POST(req) {
    try {
        await dbConnect();

        const {
            name, email, phone, address, profileImg, fbUrl, xUrl, instaUrl, 
            certificateMarksheetAmount
        } = await req.json();

        if (!name || !email || !phone) {
            return res.json({ err: "Required fields are empty!" }, { status: 500 })
        }


        const admin = await profileModel.updateOne({}, {
            $set: {
                name, email, phone, address, profileImg, fbUrl, xUrl, instaUrl,
                certificateMarksheetAmount: Number(certificateMarksheetAmount || 0)
            }
        }, { upsert: true })

        return res.json({ success: true, data: admin }, { status: 201 });
    } catch (err) {
        return res.json({ success: false, error: "Something went wrong" }, { status: 500 });
    }
}


export async function GET() {
    try {
        await dbConnect();

        const admin = await profileModel.findOne({}, { password: 0 });

        if (!admin) {
            return res.json({ msg: "Data not found" }, { status: 404 })
        }

        return res.json({ data: admin }, { status: 200 })

    } catch (err) {
        return res.json({ success: false, error: "Something went wrong" }, { status: 500 });
    }
}