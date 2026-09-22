import mongoose from 'mongoose';

const bannerSchema = new mongoose.Schema({
    page: String,
    bannerTitle: String,
    bannerSubtitle: String,
    bannerImg: Array,
    courseCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'course_categories',
        default: null
    },
}, { timestamps: true });

const bannerModel = mongoose.models.banner || mongoose.model('banner', bannerSchema);

export default bannerModel;