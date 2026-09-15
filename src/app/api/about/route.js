import { NextResponse as res, NextRequest as req } from "next/server";
import aboutModel from "@/models/about";
import dbConnect from "@/lib/connection";


export async function POST(req) {
    try {
        await dbConnect();

        const {
            bannerTitle, bannerSubtitle, aboutTitle, aboutDescription, aboutImage, historyTitle,
            historyDescription, historyData, missionTitle, missionDescription, visionTitle, visionDescription,
            principleTitle, principleDescription, principleData, mangmentTitle, managmentDescription
        } = await req.json();

        const about = await aboutModel.updateOne({}, {
            $set: {
                bannerTitle, bannerSubtitle, aboutTitle, aboutDescription, aboutImage, historyTitle,
                historyDescription, historyData, missionTitle, missionDescription, visionTitle, visionDescription,
                principleTitle, principleDescription, principleData, mangmentTitle, managmentDescription
            }
        }, { upsert: true })

        return res.json({ success: true, data: about }, { status: 201 });
    } catch (err) {
        return res.json({ success: false, error: "Something went wrong" }, { status: 500 });
    }
}


export async function GET() {
    try {
        await dbConnect();

        const about = await aboutModel.findOne({});

        if (!about) {
            return res.json({ msg: "Data not found" }, { status: 404 })
        }

        return res.json({ data: about }, { status: 200 })

    } catch (err) {
        return res.json({ success: false, error: "Something went wrong" }, { status: 500 });
    }
}