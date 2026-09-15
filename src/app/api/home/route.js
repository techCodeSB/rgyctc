import { NextResponse as res, NextRequest as req } from "next/server";
import homeModel from "@/models/home";
import dbConnect from "@/lib/connection";


export async function POST(req) {
    try {
        await dbConnect();

        const {
            aboutTitle, aboutDesc, aboutImg, openAdmissionTitle, openAdmissionSubtitle, openAdmissionDesc,
            topCategoryTitle, topCategorySubtitle, trainingTitle, trainingDesc, trainingCards, verificationTitle,
            verificationDesc, verificationCards, testimonialTitle, testimonialDesc, registrationTitle,
            facultyTitle, facultyDesc
        } = await req.json();

        const about = await homeModel.updateOne({}, {
            $set: {
                aboutTitle, aboutDesc, aboutImg, openAdmissionTitle, openAdmissionSubtitle, openAdmissionDesc,
                topCategoryTitle, topCategorySubtitle, trainingTitle, trainingDesc, trainingCards, verificationTitle,
                verificationDesc, verificationCards, testimonialTitle, testimonialDesc, registrationTitle, facultyTitle, facultyDesc
            }
        }, { upsert: true })

        return res.json({ success: true, data: about }, { status: 201 });
    } catch (err) {
        return res.json({ success: false, error: "Something went wrong" }, { status: 500 });
    }
}


export async function GET() {
    try {
        await dbConnect();

        const home = await homeModel.findOne({});

        if (!home) {
            return res.json({ msg: "Data not found" }, { status: 404 })
        }

        return res.json({ data: home }, { status: 200 })

    } catch (err) {
        return res.json({ success: false, error: "Something went wrong" }, { status: 500 });
    }
}