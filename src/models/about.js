import mongoose from 'mongoose';

const aboutSchema = new mongoose.Schema({
    bannerTitle: String,
    bannerSubtitle: String,
    aboutTitle: String,
    aboutDescription: String,
    aboutImage: String,
    historyTitle: String,
    historyDescription: String,
    historyData: [
        {
            title: String,
            year: String,
            description: String
        }
    ],
    missionTitle: String,
    missionDescription: String,
    visionTitle: String,
    visionDescription: String,
    principleTitle: String,
    principleDescription: String,
    principleData: [
        {
            title: String,
            description: String
        }
    ],
    mangmentTitle: String,
    managmentDescription: String
}, { timestamps: true });

const aboutModel = mongoose.models.about || mongoose.model('about', aboutSchema);

export default aboutModel;