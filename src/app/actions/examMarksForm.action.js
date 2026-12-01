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
                msg: "Unauthorized!"
            };
        }

        // Form data
        const studentId = formData.get("studentId")?.toString().trim();
        const semOneTheoryMarks = formData.get("semOneTheoryMarks")?.toString().trim();
        const semOnePracticalMraks = formData.get("semOnePracticalMraks")?.toString().trim();
        const semTwoTheoryMarks = formData.get("semTwoTheoryMarks")?.toString().trim();
        const semTwoPracticalMarks = formData.get("semTwoPracticalMarks")?.toString().trim();
        let grade;
        let performance;

        // Validation
        if (!studentId) {
            return {
                status: false,
                msg: "Student is required"
            };
        }

        if (!semOneTheoryMarks || !semOnePracticalMraks) {
            return {
                status: false,
                msg: "First semester theory and practical marks is required"
            };
        }

        if (!semTwoTheoryMarks || !semTwoPracticalMarks) {
            return {
                status: false,
                msg: "Second semester theory and practical marks is required"
            };
        }

        // find Grade;
        const TOTAL_MARKS = Number(semOneTheoryMarks) + Number(semOnePracticalMraks) + Number(semOneTheoryMarks) + Number(semTwoPracticalMarks);

        if (TOTAL_MARKS < 100) {
            grade = "D";
            performance = "Disqualified";
        } else if (TOTAL_MARKS >= 100 && TOTAL_MARKS <= 136) {
            grade = "C";
            performance = "Marginal";
        } else if (TOTAL_MARKS >= 137 && TOTAL_MARKS <= 176) {
            grade = "B";
            performance = "Satisfactory";
        } else if (TOTAL_MARKS >= 77 && TOTAL_MARKS <= 236) {
            grade = "B+";
            performance = "Good";
        } else if (TOTAL_MARKS >= 237 && TOTAL_MARKS <= 316) {
            grade = "A";
            performance = "Very Good";
        } else if (TOTAL_MARKS >= 317 && TOTAL_MARKS <= 356) {
            grade = "A+";
            performance = "Exellent";
        } else if (TOTAL_MARKS >= 357 && TOTAL_MARKS <= 400) {
            grade = "AA";
            performance = "Outstanding";
        }


        await dbConnect();

        const center = await centerModel.findById(centerId);
        if (!center) {
            return {
                status: false,
                msg: "Center not found!"
            };
        }

        // Check student;
        const isStudent = await studentModel.findOne({ _id: studentId, centerId });
        if (!isStudent) {
            return {
                status: false,
                msg: "Student not found"
            };
        }

        // Check alredy exist or not;
        const isExamMarksExist = await certificateInfo.findOne({ studentId });
        if (isExamMarksExist) {
            return {
                status: false,
                msg: "Already enterd marks"
            };
        }


        let certificateNumber;
        const getCertificateNo = await certificateInfo.findOne({ centerId }).sort({ _id: -1 });

        if (!getCertificateNo) {
            certificateNumber = `RGYCTC/${center.centerId.split("-")[1]}/101`;
        } else {
            const getLastNumber = Number(getCertificateNo.certificateNumber.split("/")[2]) + 1;
            certificateNumber = `RGYCTC/${center.centerId.split("-")[1]}/${getLastNumber}`;
        }

        const insert = await certificateInfo.create({
            centerId, studentId,
            semOneTheoryMarks: Number(semOneTheoryMarks),
            semOnePracticalMraks: Number(semOnePracticalMraks),
            semTwoTheoryMarks: Number(semTwoTheoryMarks),
            semTwoPracticalMarks: Number(semTwoPracticalMarks),
            grade,
            performance,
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