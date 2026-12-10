import { NextResponse as res, NextRequest as req } from "next/server";
import courseCategoryModel from "@/models/courseCategory";
import dbConnect from "@/lib/connection";


export async function GET() {
    try {
        await dbConnect();

        const about = await courseCategoryModel.find({ status: true });

        if (!about) {
            return res.json({ msg: "Data not found" }, { status: 404 })
        }

        return res.json({ data: about }, { status: 200 })

    } catch (err) {
        console.log(err)
        return res.json({ success: false, error: "Something went wrong" }, { status: 500 });
    }
}