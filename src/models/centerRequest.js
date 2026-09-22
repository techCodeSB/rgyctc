import mongoose from 'mongoose';

const centerRequestSchema = new mongoose.Schema({
    name: String,
    centerHead: String,
    email: String,
    phone: String,
    homeAdd: String,
    homeCity: String,
    homeZipCode: String,
    homeState: String,

    instituteAdd: String,
    instituteCity: String,
    instituteZipCode: String,
    instituteState: String,
    
    instituteHedPhoto: String,
    voterImg: String,
    panImg: String,
    bankDepositImg: String,
    terms: Boolean
}, { timestamps: true });

const centerRequestModel = mongoose.models['center_request'] || mongoose.model('center_request', centerRequestSchema);

export default centerRequestModel;