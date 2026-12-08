// actions/studentVerification.action.js

'use server'

import studentModel from '@/models/student'
import dbConnect from '@/lib/connection'

export const getStudentInfo = async (prevState, formData) => {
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
            }).populate("courseId").populate("centerId").lean()

        if (!student) {
            return {
                success: false,
                error: 'Student not found.',
                student: null
            }
        }

        return {
            success: true,
            error: null,
            student: JSON.parse(JSON.stringify(student))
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