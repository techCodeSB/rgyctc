import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import instructorsModel from "@/models/instructors";



export async function POST(req) {
    try {
        await dbConnect();

        const {
            name, designation, description, fb, twitter,
            linked_in, image, isFeatured, customDesignation
        } = await req.json();

        if ([name, designation, description, image].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 })
        }

        // insert Data
        const insert = await instructorsModel.create({
            name, designation, description, fb, twitter, linked_in, image, isFeatured, customDesignation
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
            instructorsModel.find().skip(skip).limit(limit).sort({_id: -1}),
            instructorsModel.countDocuments()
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