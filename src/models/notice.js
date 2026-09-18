import mongoose from 'mongoose'


const noticeSchema = new mongoose.Schema({
    title: String,
    description: String,
    status: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const noticeModel = mongoose.models.notice || mongoose.model("notice", noticeSchema);

export default noticeModel;