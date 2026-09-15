import { NextResponse as res, NextRequest as req } from "next/server";
import contactModel from "@/models/contact";
import dbConnect from "@/lib/connection";


export async function POST(req) {
    try {
        await dbConnect();

        const {
            bannerTitle, bannerSubtitle, sectionTitle, sectionDesc,
            address, phone, email, mapUrl
        } = await req.json();


        if ([address, phone, email].some(f => !f || f === "")) {
            return res.json({ success: false, err: "Address, phone, email are required" }, { status: 500 });
        }

        const about = await contactModel.updateOne({}, {
            $set: {
                bannerTitle, bannerSubtitle, sectionTitle, sectionDesc,
                address, phone, email, mapUrl
            }
        }, { upsert: true })

        return res.json({ success: true, data: about }, { status: 201 });
    } catch (err) {
        return res.json({ success: false, err: "Something went wrong" }, { status: 500 });
    }
}


export async function GET() {
    try {
        await dbConnect();

        const about = await contactModel.findOne({});

        if (!about) {
            return res.json({ msg: "Data not found" }, { status: 404 })
        }

        return res.json({ data: about }, { status: 200 })

    } catch (err) {
        return res.json({ success: false, error: "Something went wrong" }, { status: 500 });
    }
}