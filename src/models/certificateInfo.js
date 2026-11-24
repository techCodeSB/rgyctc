const mongoose = require("mongoose");

const certificateInfoSchema = new mongoose.Schema({
    centerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "center"
    },
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "student"
    },
    theoryMarks: Number,
    practicalMarks: Number,
    grade: String,
    certificateNumber: String
}, { timestamps: true });

const certificateModel = mongoose.models['certificate_info'] || mongoose.model("certificate_info", certificateInfoSchema);

export default certificateModel;