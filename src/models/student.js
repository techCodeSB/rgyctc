import mongoose from 'mongoose'


const studentSchema = new mongoose.Schema({
    registrationId: {
        type: String,
        unique: true,
        index: true
    },
    centerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "center",
        index: true
    },
    courseCategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "course_categories"
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "course"
    },
    studentName: String,
    dateOfBirth: Date,
    gender: {
        type: String,
        enum: ['male', 'female', 'other']
    },
    fatherOrGurdianName: String,
    motherName: String,
    husbandName: String,
    session: String,
    address: String,
    phone: String,
    adharNumber: String,
    profileImg: String,
    addmissionDate: Date,
    status: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const studentModel = mongoose.models.student || mongoose.model("student", studentSchema);

export default studentModel;