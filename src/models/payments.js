import mongoose from 'mongoose'


const paymentSchema = new mongoose.Schema({
    centerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "center"
    },
    bankName: String,
    transferType: String,
    amount: Number,
    depositDate: Date,
    receiptImg: String,
    requestStatus: {
        type: String,
        enum: ['approve', 'pending', 'reject'],
        default: 'pending'
    }
}, { timestamps: true });

const paymentModel = mongoose.models.payments || mongoose.model("payments", paymentSchema);

export default paymentModel;