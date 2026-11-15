"use server";

import fs from "fs";
import path from "path";
import { headers } from "next/headers";
import dbConnect from "@/lib/connection";
import centerModel from "@/models/center";
import studentModel from "@/models/student";
import profileModel from "@/models/profile";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024; // 2MB

export async function addStudentAction(prev, formData) {
    let filePath = null;

    try {
        // Middleware se verified center ID
        const headersList = await headers();
        const centerId = headersList.get("x-center-id");

        if (!centerId) {
            return { status: false, msg: "Unauthorized" };
        }

        // Form data
        const get = (key) => formData.get(key)?.toString().trim();

        const courseCategoryId = get("course_category");
        const courseId = get("course");
        const studentName = get("studentName");
        const dateOfBirth = get("dateOfBirth");
        const gender = get("gender");
        const fatherOrGurdianName = get("fatherName");
        const motherName = get("motherName");
        const husbandName = get("husbandName");
        const session = get("session");
        const addmissionDate = get("admissionDate");
        const phone = get("phone");
        const adharNumber = get("adharNumber");
        const address = get("address");
        const profileImg = formData.get("profileImg");

        // Validation
        const required = {
            "Course Category": courseCategoryId,
            "Course": courseId,
            "Student Name": studentName,
            "Date of Birth": dateOfBirth,
            "Gender": gender,
            "Father/Guardian Name": fatherOrGurdianName,
            "Session": session,
            "Admission Date": addmissionDate,
            "Phone": phone,
            "Adhar Number": adharNumber,
            "Address": address,
        };

        for (const [label, value] of Object.entries(required)) {
            if (!value) return { status: false, msg: `${label} is required` };
        }

        if (!profileImg || typeof profileImg === "string" || profileImg.size === 0) {
            return { status: false, msg: "Profile Image is required" };
        }
        if (!ALLOWED_TYPES.includes(profileImg.type)) {
            return { status: false, msg: "Only JPG, PNG or WEBP image allowed" };
        }
        if (profileImg.size > MAX_SIZE) {
            return { status: false, msg: "Image must be less than 2MB" };
        }

        await dbConnect();

        // Duplicate check
        const isExist = await studentModel.findOne({ adharNumber });
        if (isExist) {
            return { status: false, msg: "This Student already exists" };
        }

        // Get Amount;
        let amount = await profileModel.findOne({}, { certificateMarksheetAmount: 1 });
        amount = amount.certificateMarksheetAmount;


        // Center check
        const centerData = await centerModel.findById(centerId);
        if (!centerData) {
            return { status: false, msg: "Center not found" };
        }

        // Check balance;
        if (Number(centerData.balance) < Number(amount)) {
            return { status: false, msg: "Insufficient balance" };
        }

        // Save image to public/student_photo
        const uploadDir = path.join(process.cwd(), "public", "student_photo");
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const ext = profileImg.type.split("/")[1];
        const buffer = Buffer.from(await profileImg.arrayBuffer());
        const fileName = `${adharNumber}_${Date.now()}.${ext}`;
        filePath = path.join(uploadDir, fileName);

        fs.writeFileSync(filePath, buffer);
        const dbImagePath = `/student_photo/${fileName}`;

        // Generate Registration Number; RGYCTC-101 -> RGYCTC101-111
        const [prefix, num] = centerData.centerId.split("-");
        const centerRegId = prefix + num;

        let registrationId;
        const lastStudent = await studentModel.findOne().sort({ _id: -1 });
        if (lastStudent) {
            const getNum = Number(lastStudent.registrationId.split("-")[1]) + 1;
            registrationId = `${centerRegId}-${getNum}`;
        } else {
            registrationId = `${centerRegId}-111`;
        }

        // Make sure last number is unique
        while (true) {
            const regOnly = registrationId.split("-")[0];
            const lastId = registrationId.split("-")[1];
            const checkReg = await studentModel.findOne({
                registrationId: { $regex: `-${lastId}$` },
            });

            if (checkReg) {
                registrationId = `${regOnly}-${Number(lastId) + 1}`;
                continue;
            }
            break;
        }

        // Create student
        let insert;
        try {
            insert = await studentModel.create({
                registrationId, centerId, courseCategoryId, courseId, studentName,
                dateOfBirth, gender, fatherOrGurdianName, motherName, husbandName,
                session, address, phone, profileImg: dbImagePath, addmissionDate,
                adharNumber,
            });

            // Update center balance;
            await centerModel.updateOne({ _id: centerId }, {
                $inc: {
                    balance: -Number(amount)
                }
            })
        } catch (dbErr) {
            console.error("Student create error:", dbErr);
            fs.unlink(filePath, () => { }); // rollback image on db failure
            return { status: false, msg: "Data not created!" };
        }

        return {
            status: true,
            msg: "Student added successfully",
            data: JSON.parse(JSON.stringify(insert)),
        };
    } catch (error) {
        console.error("Add Student Error:", error);
        if (filePath) fs.unlink(filePath, () => { });
        return { status: false, msg: "Something went wrong!" };
    }
}