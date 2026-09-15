import mongoose from 'mongoose'


const gallerySchema = new mongoose.Schema({
    img: String,
    type: {
        type: String,
        enum: ['gallery', 'certificate']
    },
    status: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const galleryModel = mongoose.models.gallery || mongoose.model("gallery", gallerySchema);

export default galleryModel;