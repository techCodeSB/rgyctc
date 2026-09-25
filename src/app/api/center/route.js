import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import centerModel from "@/models/center";



export async function POST(req) {
    try {
        await dbConnect();

        const {
            centerName, directorName, email, phone, address,
            city, pinCode, state, status, password
        } = await req.json();

        console.log(centerName, directorName, email, phone, address,
            city, pinCode, state, status, password)

        if ([centerName, directorName, email, phone, address,
            city, pinCode, state, password].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 })
        }

        let finalId;
        // Get Last record;
        const lastCenterId = await centerModel.findOne({}).sort({ _id: -1 });
        if (lastCenterId) {
            const centerId = lastCenterId.centerId;
            const onlyId = centerId.split("-")[1];

            finalId = `RGYCTC-${Number(onlyId) + 1}`
        }
        else {
            finalId = 'RGYCTC-101'
        }

        // insert Data
        const insert = await centerModel.create({
            centerName, directorName, email, phone, address,
            city, pinCode, state, status, password,
            centerId: finalId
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
            centerModel.find().skip(skip).limit(limit).sort({ _id: -1 }),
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