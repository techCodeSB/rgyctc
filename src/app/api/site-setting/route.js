import { NextResponse as res, NextRequest as req } from "next/server";
import siteSettingModel from "@/models/siteSetting";
import dbConnect from "@/lib/connection";


export async function POST(req) {
    try {
        await dbConnect();

        const {
            headerTitle, headerSubtitle, isoText, siteLogo, isoLogo, affiliationText,
            footerTitle, footerSubtitle, footerDesc, fbUrl, twitterUrl, youtubeUrl
        } = await req.json();


        if ([headerTitle, headerSubtitle, isoText, siteLogo, isoLogo, affiliationText,
            footerTitle, footerSubtitle, footerDesc].some(f => !f || f === "")) {
            return res.json({ success: false, err: "required fields are empty" }, { status: 500 });
        }

        const about = await siteSettingModel.updateOne({}, {
            $set: {
                headerTitle, headerSubtitle, isoText, siteLogo, isoLogo, affiliationText,
                footerTitle, footerSubtitle, footerDesc, fbUrl, twitterUrl, youtubeUrl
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

        const about = await siteSettingModel.findOne({});

        if (!about) {
            return res.json({ msg: "Data not found" }, { status: 404 })
        }

        return res.json({ data: about }, { status: 200 })

    } catch (err) {
        return res.json({ success: false, error: "Something went wrong" }, { status: 500 });
    }
}