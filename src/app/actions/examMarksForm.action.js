"use server";

import dbConnect from "@/lib/connection";
import centerModel from "@/models/center";
import certificateInfo from "@/models/certificateInfo";
import studentModel from "@/models/student";
import { headers } from "next/headers";

export async function examFormAction(prev, formData) {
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
        const theoryMarks = formData.get("theoryMarks")?.toString().trim();
        const practicalMarks = formData.get("practicalMarks")?.toString().trim();
        const grade = formData.get("grade")?.toString().trim();

        // Validation
        if (!studentId) {
            return {
                status: false,
                msg: "Student is required"
            };
        }

        if (!theoryMarks) {
            return {
                status: false,
                msg: "Theory Marks is required"
            };
        }

        if (!practicalMarks) {
            return {
                status: false,
                msg: "Practical Marks is required"
            };
        }

        if (!grade) {
            return {
                status: false,
                msg: "Grade is required"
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
        const isExamMarksExist = await certificateInfo.findOne({studentId});
        if(isExamMarksExist){
            return {
                status: false,
                msg: "Already enterd marks"
            };
        }


        let certificateNumber;
        const getCertificateNo = await certificateInfo.findOne({centerId}).sort({_id: -1});

        if(!getCertificateNo){
            certificateNumber = `RGYCTC/${center.centerId.split("-")[1]}/101`;
        }else{
            const getLastNumber = Number(getCertificateNo.certificateNumber.split("/")[2]) + 1;
            certificateNumber = `RGYCTC/${center.centerId.split("-")[1]}/${getLastNumber}`;
        }

        const insert = await certificateInfo.create({
            centerId, studentId,
            theoryMarks: Number(theoryMarks),
            practicalMarks: Number(practicalMarks),
            grade,
            certificateNumber
        });

        return {
            status: true,
            msg: "Exam marks enterd successfully",
            data: JSON.parse(JSON.stringify(insert))
        };

    } catch (error) {
        console.error("Exam marks Error:", error);

        return {
            status: false,
            msg: "Something went wrong!"
        };
    }
}