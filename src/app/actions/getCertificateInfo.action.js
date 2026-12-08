'use server'

import studentModel from '@/models/student'
import dbConnect from '@/lib/connection'
import certificateModel from '@/models/certificateInfo'

export const getCertificateInfo = async (prevState, formData) => {
    const reg = formData.get('regId')
    if (!reg) {
        return {
            success: false,
            error: 'Enter registration id',
            student: null
        }
    }

    try {
        await dbConnect()

        const student = await studentModel.findOne({
            status: true,
            registrationId: reg.toUpperCase()
        })

        if (!student) {
            return {
                success: false,
                error: 'Student not found.',
                student: null
            }
        }

        const certificateInfo = await certificateModel
            .findOne({ studentId: student._id, status: true })
            .populate({
                path: "studentId",
                populate: [
                    { path: "courseId" },
                    { path: "centerId" },
                ],
            });

        if (!certificateInfo) {
            return {
                success: false,
                error: 'Certificate not available yet!',
                student: null
            }
        }

        return {
            success: true,
            error: null,
            student: JSON.parse(JSON.stringify(certificateInfo))
        }

    } catch (err) {
        console.log(err)

        return {
            success: false,
            error: 'Something went wrong.',
            student: null
        }
    }
}