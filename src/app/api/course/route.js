import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import courseModel from "@/models/course";



export async function POST(req) {
    try {
        await dbConnect();

        const {
            courseName, category, eligiblity, duration,
            details, status, courseImg, isFeatured, semOneSubject, semTwoSubject
        } = await req.json();


        if ([courseName, category, eligiblity, duration].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 })
        }

        // Check existance;
        const isExist = await courseModel.findOne({ courseName });
        if (isExist) {
            return res.json({ err: "This Course already exists" }, { status: 409 })
        }

        // insert Data
        const insert = await courseModel.create({
            courseName, category, eligiblity, duration,
            details, status, courseImg, isFeatured,semOneSubject, semTwoSubject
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

        const courseCategoryId = searchParams.get("category");


        // Filter
        const filter = {};
        if (courseCategoryId) filter.category = courseCategoryId


        const [data, total] = await Promise.all([
            courseModel.find(filter).populate("category").skip(skip).limit(limit).sort({ _id: -1 }),
            courseModel.countDocuments()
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