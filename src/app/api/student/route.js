import fs from "fs";
import path from "path";
import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import studentModel from "@/models/student";
import centerModel from "@/models/center";
import courseModel from "@/models/course";
import courseCategoryModel from '@/models/courseCategory';



export async function POST(req) {
    try {
        await dbConnect();

        const {
            centerId, courseCategoryId, courseId, studentName, dateOfBirth,
            gender, fatherOrGurdianName, motherName, husbandName, session,
            address, phone, profileImg, addmissionDate, status, adharNumber
        } = await req.json();

        if ([centerId, courseCategoryId, courseId, studentName, dateOfBirth, adharNumber,
            gender, fatherOrGurdianName, session, address, phone, profileImg, addmissionDate
        ].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 });
        }

        const isExist = await studentModel.findOne({ adharNumber });
        if (isExist) {
            return res.json({ err: "This Student already exists" }, { status: 409 });
        }

        // save base64 image to public/student_photo
        const uploadDir = path.join(process.cwd(), "public", "student_photo");
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const matches = profileImg.match(/^data:(.+);base64,(.+)$/);
        if (!matches) {
            return res.json({ err: "Invalid image data" }, { status: 400 });
        }

        const ext = matches[1].split("/")[1];
        const buffer = Buffer.from(matches[2], "base64");
        const fileName = `${adharNumber}_${Date.now()}.${ext}`;
        const filePath = path.join(uploadDir, fileName);

        fs.writeFileSync(filePath, buffer);
        const dbImagePath = `/student_photo/${fileName}`;


        // Generate Registration Number; RGYCTC-101
        let registrationId;
        const centerData = await centerModel.findOne({ _id: centerId });
        const centerRegId = centerData.centerId.split("-")[0] + centerData.centerId.split("-")[1]; //result: RGYCTC101

        // Get last student; RGYCTC101-111
        const lastStudent = await studentModel.findOne().sort({ _id: -1 });
        if (lastStudent) {
            const getNum = Number(lastStudent.registrationId.split("-")[1]) + 1; //Get only last then incress eg: 111 + 1 = 112

            registrationId = `${centerRegId}-${getNum}`;
        } else {
            registrationId = `${centerRegId}-111`;
        }

        // Check Registration Number;
        while (true) {
            const regOnly = registrationId.split("-")[0];
            const lastId = registrationId.split("-")[1];
            const checkReg = await studentModel.findOne({
                registrationId: {
                    $regex: `-${lastId}$`
                }
            })

            if (checkReg) {
                registrationId = `${regOnly}-${Number(lastId) + 1}`;
                continue
            }

            break;
        }



        let insert;
        try {
            insert = await studentModel.create({
                registrationId, centerId, courseCategoryId, courseId, studentName, dateOfBirth,
                gender, fatherOrGurdianName, motherName, husbandName, session,
                address, phone, profileImg: dbImagePath, addmissionDate, status, adharNumber
            });
        } catch (dbErr) {
            fs.unlink(filePath, () => { }); // rollback image on db failure
            return res.json({ err: "Data not created!" }, { status: 500 });
        }

        return res.json({ data: insert }, { status: 201 });

    } catch (err) {
        console.log(err);
        return res.json({ err: "Something went wrong" }, { status: 500 });
    }
}



export async function GET(req) {
    try {
        await dbConnect();

        const { searchParams } = new URL(req.url);
        const page = parseInt(searchParams.get("page")) || 1;
        const limit = parseInt(searchParams.get("limit")) || 10;
        const skip = (page - 1) * limit;

        // Get filters;
        const center = searchParams.get("center");
        const courseCategory = searchParams.get("courseCat");
        const fromAdmission = searchParams.get("fromDate");
        const toAdmission = searchParams.get("toDate");
        const studentStatus = searchParams.get("status");
        const keyword = searchParams.get("keyword");


        // Filter Set
        const filters = {};

        if (center) filters.centerId = center;

        if (courseCategory) filters.courseCategoryId = courseCategory;

        if (studentStatus) filters.status = studentStatus === "true";

        if (fromAdmission || toAdmission) {
            filters.addmissionDate = {};
            if (fromAdmission) filters.addmissionDate.$gte = new Date(fromAdmission);
            if (toAdmission) filters.addmissionDate.$lte = new Date(toAdmission);
        }

        if (keyword) {
            filters.$or = [
                { studentName: { $regex: keyword, $options: "i" } },
                { phone: { $regex: keyword, $options: "i" } },
                { adharNumber: { $regex: keyword, $options: "i" } },
            ];
        }


        const [data, total] = await Promise.all([
            studentModel.find(filters)
                .populate("centerId")
                .populate("courseCategoryId")
                .populate("courseId")
                .skip(skip)
                .limit(limit)
                .sort({ _id: -1 }),

            studentModel.countDocuments()
        ]);

        console.log(data)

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