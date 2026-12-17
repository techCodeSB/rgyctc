const mongoose = require("mongoose");

const certificateInfoSchema = new mongoose.Schema({
    centerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "center"
    },
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "student",
        unique: true,
        required: true
    },
    semOneTheoryMarks: Number,
    // Preserve the stored field used by existing certificates and reports.
    semOnePracticalMraks: { type: Number, alias: "semOnePracticalMarks" },
    semesterCount: { type: Number, enum: [1, 2] },
    semTwoTheoryMarks: Number,
    semTwoPracticalMarks: Number,
    grade: String,
    performance: String,
    certificateNumber: { type: String, unique: true, required: true },
    status:{
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const certificateModel = mongoose.models['certificate_info'] || mongoose.model("certificate_info", certificateInfoSchema);

export default certificateModel;