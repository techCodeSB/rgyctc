"use server";

import dbConnect from "@/lib/connection";
import centerModel from "@/models/center";
import certificateInfo from "@/models/certificateInfo";
import studentModel from "@/models/student";
import { headers } from "next/headers";

export async function examMarskSearchFormAction(prev, formData) {
    try {
        // Middleware se verified center ID
        const headersList = await headers();
        const centerId = headersList.get("x-center-id");

        if (!centerId) {
            return {
                status: false,
                msg: "Unauthorized"
            };
        }

        // Form data
        const studentId = formData.get("studentId")?.toString().trim();

        // Validation
        if (!studentId) {
            return {
                status: false,
                msg: "Student is required"
            };
        }

        await dbConnect();

        const center = await centerModel.findById(centerId);
        if (!center) {
            return {
                status: false,
                msg: "Center not found"
            };
        }

        // Check student;
        const isStudent = await studentModel.findOne({_id: studentId, centerId});
        if (!isStudent) {
            return {
                status: false,
                msg: "Student not found"
            };
        }

        // Check alredy exist or not;
        const marksData = await certificateInfo.findOne({studentId, centerId}).populate("studentId");
        if(!marksData){
            return {
                status: false,
                msg: "Exam marks not found"
            };
        }

        return {
            status: true,
            msg: "Exam marks found successfully",
            data: JSON.parse(JSON.stringify(marksData))
        };

    } catch (error) {
        console.error("Exam marks Error:", error);

        return {
            status: false,
            msg: "Something went wrong!"
        };
    }
}