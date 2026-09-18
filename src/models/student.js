import mongoose from 'mongoose'


const studentSchema = new mongoose.Schema({
    studentId: String,
    centerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "center"
    },
    
    status: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const studentModel = mongoose.models.student || mongoose.model("student", studentSchema);

export default studentModel;