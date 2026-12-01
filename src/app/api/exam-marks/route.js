import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import studentModel from "@/models/student";
import centerModel from "@/models/center";
import courseModel from "@/models/course";
import courseCategoryModel from '@/models/courseCategory';
import certificateModel from "@/models/certificateInfo";


export async function GET(req) {
    try {
        await dbConnect();

        const { searchParams } = new URL(req.url);
        const page = parseInt(searchParams.get("page")) || 1;
        const limit = parseInt(searchParams.get("limit")) || 10;
        const skip = (page - 1) * limit;

        // Get filters;
        const center = searchParams.get("center");
        const status = searchParams.get("status");

        // Filter Set
        const filters = {};

        if (center) filters.centerId = center;

        if (status) filters.status = status === "true";

        const [data, total] = await Promise.all([
            certificateModel.find(filters)
                .populate("centerId")
                .populate("studentId")
                .skip(skip)
                .limit(limit)
                .sort({ _id: -1 }),

            certificateModel.countDocuments()
        ]);

        return res.json({
            data,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }, { status: 200 });

    } catch (err) {
        console.log(err);
        return res.json({ err: "Something went wrong" }, { status: 500 });
    }
}