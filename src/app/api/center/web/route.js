import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import centerModel from "@/models/center";



export async function GET(req) {
    try {
        await dbConnect();

        const { searchParams } = new URL(req.url);
        const page = parseInt(searchParams.get("page")) || 1;
        const limit = parseInt(searchParams.get("limit")) || 10;
        const skip = (page - 1) * limit;

        // Get All Filters
        const state = searchParams.get("state");


        // Fitler Data
        const filter = {};
        if (state) filter.state = state;


        const [data, total] = await Promise.all([
            centerModel.find(filter, { centerName: 1, directorName: 1, centerId: 1, address: 1 })
                .skip(skip)
                .limit(limit)
                .sort({ _id: -1 }),
            centerModel.countDocuments()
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