import mongoose from 'mongoose'


const studentSchema = new mongoose.Schema({
    registrationId: String,
    centerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "center"
    },
    courseCategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "course_category"
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "course"
    },
    studentName: String,
    dateOfBirth:Date,
    gender: {
        typ: String,
        enum:['male', 'female']
    },
    fatherOrGurdianName: String,
    motherName: String,
    husbandName: String,
    session: String,
    address: String,
    phone: String,
    profileImg: String,
    addmissionDate: String,
    status: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const studentModel = mongoose.models.student || mongoose.model("student", studentSchema);

export default studentModel;