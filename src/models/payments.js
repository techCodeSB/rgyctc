import mongoose from 'mongoose'


const instructorsSchema = new mongoose.Schema({
    bankName: String,
    transferType: String,
    amount: Number,
    depositDate: Date,
    receiptImg: String,
    requestStatus: {
        type: String,
        enum: ['apporve', 'pending', 'reject'],
        default: 'pending'
    }
}, { timestamps: true });

const instructorsModel = mongoose.models.instructors || mongoose.model("instructors", instructorsSchema);

export default instructorsModel;