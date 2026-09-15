import mongoose from 'mongoose';

const bankSchema = new mongoose.Schema({
    bannerTitle: String,
    bannerSubtitle: String,
    bankName: String,
    holderName: String,
    accNumber: String,
    ifscCode: String,
    bankBranch: String,
    upiId: String
}, { timestamps: true });

const bankModel = mongoose.models.bank || mongoose.model('bank', bankSchema);

export default bankModel;