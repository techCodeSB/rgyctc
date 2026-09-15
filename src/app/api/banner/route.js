import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import bannerModel from "@/models/banner";



export async function POST(req) {
    try {
        await dbConnect();

        const {
           title, bannerTitle, bannerSubtitle, bannerImg
        } = await req.json();

        if (!title) {
            return res.json({ err: "Banner title is required" }, { status: 400 })
        }

        // insert Data
        const insert = await bannerModel.create({
            title, bannerTitle, bannerSubtitle, bannerImg
        });

        if (!insert) {
            return res.json({ err: "Instructor not created!" }, { status: 500 })
        }

        return res.json({ data: insert }, { status: 201 })

    } catch (err) {
        return res.json({ err: "Something went wrong" }, { status: 500 })
    }
}



export async function GET(req) {
    try {
        await dbConnect();

        const { searchParams } = new URL(req.url);
        const page = parseInt(searchParams.get("page")) || 1;
        const limit = parseInt(searchParams.get("limit")) || 10;
        const skip = (page - 1) * limit;

        const [data, total] = await Promise.all([
            bannerModel.find().skip(skip).limit(limit),
            bannerModel.countDocuments()
        ]);

        return res.json({
            data,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }, { status: 200 });

    } catch (err) {
        return res.json({ err: "Something went wrong" }, { status: 500 });
    }
}