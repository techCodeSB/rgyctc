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
    semOneTheoryMarks: Number,
    semOnePracticalMraks: Number,
    semTwoTheoryMarks: Number,
    semTwoPracticalMarks: Number,
    grade: String,
    performance: String,
    certificateNumber: String,
    status:{
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const certificateModel = mongoose.models['certificate_info'] || mongoose.model("certificate_info", certificateInfoSchema);

export default certificateModel;