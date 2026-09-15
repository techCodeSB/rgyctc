import mongoose from 'mongoose';

const bannerSchema = new mongoose.Schema({
    title: String,
    bannerTitle: String,
    bannerSubtitle: String,
    bannerImg:Array
}, { timestamps: true });

const bannerModel = mongoose.models.banner || mongoose.model('banner', bannerSchema);

export default bannerModel;