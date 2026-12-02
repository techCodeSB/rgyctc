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
        const filters = { status: false };

        if (center) filters.centerId = center;

        if (status) filters.status = status === "true";

        const [data, total] = await Promise.all([
            certificateModel.find(filters)
                .populate("centerId")
                .populate({
                    path: "studentId",
                    populate: [
                        { path: "courseId" },
                    ],
                })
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

export async function POST(req) {
    const { certificateId } = await req.json();

    if (!certificateId) {
        return res.json({ err: "required fields are empty!" }, { status: 400 })
    }

    try {
        const approve = await certificateModel.updateOne({ _id: certificateId }, {
            $set: {
                status: true
            }
        })

        if (approve.modifiedCount === 0) {
            return res.json({ err: "Certificate update failed!" }, { status: 500 })
        }

        return res.json({ msg: "Certificate approve successfully!" }, { status: 200 })

    } catch (err) {
        return res.json({ err: "Something went wrong" }, { status: 500 })
    }
}