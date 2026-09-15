import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import galleryModel from "@/models/gallery";



export async function POST(req) {
    try {
        await dbConnect();

        const {
            img, type, status
        } = await req.json();

        console.log( img, type, status)

        if ([img, type].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 })
        }

        // insert Data
        const insert = await galleryModel.create({
            img, type, status
        });

        if (!insert) {
            return res.json({ err: "Data not created!" }, { status: 500 })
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
            galleryModel.find().skip(skip).limit(limit).sort({_id: -1}),
            galleryModel.countDocuments()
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