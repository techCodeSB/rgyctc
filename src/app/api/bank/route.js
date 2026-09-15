import { NextResponse as res, NextRequest as req } from "next/server";
import bankModel from "@/models/bank";
import dbConnect from "@/lib/connection";


export async function POST(req) {
    try {
        await dbConnect();

        const {
            bannerTitle, bannerSubtitle, bankName, accNumber, ifscCode, bankBranch, upiId, holderName
        } = await req.json();


        if ([bankName, accNumber, ifscCode, bankBranch].some(f => !f || f === "")) {
            return res.json({ success: false, err: "All Bank details are required" }, { status: 500 });
        }

        const about = await bankModel.updateOne({}, {
            $set: {
                bannerTitle, bannerSubtitle, bankName, accNumber, ifscCode, bankBranch, upiId, holderName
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

        const about = await bankModel.findOne({});

        if (!about) {
            return res.json({ msg: "Data not found" }, { status: 404 })
        }

        return res.json({ data: about }, { status: 200 })

    } catch (err) {
        return res.json({ success: false, error: "Something went wrong" }, { status: 500 });
    }
}