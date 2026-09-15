import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import testimonialModel from "@/models/testimonial";



export async function POST(req) {
    try {
        await dbConnect();

        const {
            name, designation, description, stars, status
        } = await req.json();

        if ([name, designation, description].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 })
        }

        // insert Data
        const insert = await testimonialModel.create({
            name, designation, description, stars, status
        });

        if (!insert) {
            return res.json({ err: "Data not created!" }, { status: 500 })
        }

        return res.json({ data: insert }, { status: 201 })

    } catch (err) {
        console.log(err)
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
            testimonialModel.find().skip(skip).limit(limit).sort({ _id: -1 }),
            testimonialModel.countDocuments()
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