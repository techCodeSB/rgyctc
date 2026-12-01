import fs from "fs";
import path from "path";
import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import studentModel from "@/models/student";



export async function GET(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

        const data = await studentModel.findById(id).populate("courseId");

        if (!data) {
            return res.json({ err: "Not found" }, { status: 404 });
        }

        return res.json({ data }, { status: 200 });

    } catch (err) {
        return res.json({ err: "Something went wrong" }, { status: 500 });
    }
}


export async function DELETE(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

        const data = await studentModel.findByIdAndDelete(id);

        if (!data) {
            return res.json({ err: "Not found" }, { status: 404 });
        }

        // delete profile image from public folder
        if (data.profileImg) {
            const imgPath = path.join(process.cwd(), "public", data.profileImg);
            fs.unlink(imgPath, (err) => {
                if (err) console.log("Image delete failed:", err.message);
            });
        }

        return res.json({ data }, { status: 200 });

    } catch (err) {
        return res.json({ err: "Something went wrong" }, { status: 500 });
    }
}

export async function PATCH(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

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

        const existingStudent = await studentModel.findById(id);
        if (!existingStudent) {
            return res.json({ err: "Student not found" }, { status: 404 });
        }

        const isExist = await studentModel.findOne({ adharNumber, _id: { $ne: id } });
        if (isExist) {
            return res.json({ err: "This Student already exists" }, { status: 409 });
        }

        let finalProfileImg = profileImg;
        let newFilePath = null;

        // agar naya base64 image aaya hai to save karo
        if (profileImg.startsWith("data:")) {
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
            newFilePath = path.join(uploadDir, fileName);

            fs.writeFileSync(newFilePath, buffer);
            finalProfileImg = `/student_photo/${fileName}`;
        }

        let update;
        try {
            update = await studentModel.updateOne({ _id: id }, {
                $set: {
                    centerId, courseCategoryId, courseId, studentName, dateOfBirth,
                    gender, fatherOrGurdianName, motherName, husbandName, session,
                    address, phone, profileImg: finalProfileImg, addmissionDate, status, adharNumber
                }
            });
        } catch (dbErr) {
            if (newFilePath) fs.unlink(newFilePath, () => {}); // rollback new image on db failure
            console.log(dbErr);
            return res.json({ err: "Student not update!" }, { status: 500 });
        }

        if (update.modifiedCount === 0) {
            if (newFilePath) fs.unlink(newFilePath, () => {});
            return res.json({ err: "Student not update!" }, { status: 500 });
        }

        // agar naya image save hua tha to purani wali delete karo
        if (newFilePath && existingStudent.profileImg) {
            const oldPath = path.join(process.cwd(), "public", existingStudent.profileImg);
            fs.unlink(oldPath, () => {});
        }

        return res.json({ msg: "Update successfully" }, { status: 200 });

    } catch (err) {
        console.log(err);
        return res.json({ err: "Something went wrong" }, { status: 500 });
    }
}