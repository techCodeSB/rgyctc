"use server";

import dbConnect from "@/lib/connection";
import "@/models/course";
import centerModel from "@/models/center";
import certificateInfo from "@/models/certificateInfo";
import studentModel from "@/models/student";
import { headers } from "next/headers";
import { hasContent } from '@/utils/hasContent';
import { evaluateMarks } from '@/utils/examMarks';

const failure = msg => ({ status: false, msg });
const duplicate = 'Marks have already been entered for this student.';

async function issueCertificate(centerId, code, studentId, marks) {
    // Wait for the unique indexes before accepting concurrent submissions.
    await certificateInfo.init();
    for (let attempt = 0; attempt < 5; attempt++) {
        const latest = await certificateInfo.findOne({ centerId })
            .select('certificateNumber')
            .collation({ locale: 'en', numericOrdering: true })
            .sort({ certificateNumber: -1 }).lean();
        const last = latest ? Number(latest.certificateNumber.split('/')[2]) : 100;
        if (!Number.isSafeInteger(last) || last < 100) {
            throw new Error('Invalid previous certificate number');
        }

        try {
            return await certificateInfo.create({
                centerId, studentId, ...marks,
                certificateNumber: 'RGYCTC/' + code + '/' + (last + 1),
            });
        } catch (error) {
            if (error.code !== 11000 || !error.keyPattern?.certificateNumber) throw error;
            // Another submission claimed this number. Read the new maximum and retry.
        }
    }
    throw new Error('Could not allocate a unique certificate number');
}

export async function examFormAction(prev, formData) {
    try {
        const centerId = (await headers()).get("x-center-id");
        if (!centerId) return failure("Unauthorized!");

        const studentId = formData.get("studentId")?.toString().trim();
        if (!studentId || !/^[a-f0-9]{24}$/i.test(studentId)) return failure("Select a valid student.");

        await dbConnect();
        const student = await studentModel.findOne({ _id: studentId, centerId, status: true }).populate("courseId");
        if (!student) return failure("Student not found");
        if (!hasContent(student.courseId?.semOneSubject)) return failure("First semester subjects are missing.");

        const marks = evaluateMarks(formData, hasContent(student.courseId.semTwoSubject));
        if (marks.error) return failure(marks.error);
        if (await certificateInfo.exists({ studentId })) return failure(duplicate);

        const center = await centerModel.findById(centerId);
        const code = center?.centerId?.split("-")[1];
        if (!code) return failure("Invalid center code.");

        const insert = await issueCertificate(centerId, code, studentId, marks);
        return {
            status: true,
            msg: "Exam marks entered successfully",
            data: JSON.parse(JSON.stringify(insert))
        };
    } catch (error) {
        if (error.code === 11000 && error.keyPattern?.studentId) return failure(duplicate);
        console.error("Exam marks Error:", error);
        return failure("Could not save exam marks. Please try again.");
    }
}
