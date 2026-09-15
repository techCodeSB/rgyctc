const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
    bannerTitle: String,
    bannerSubtitle: String,
    sectionTitle: String,
    sectionDesc: String,
    address: String,
    phone: String,
    email: String,
    mapUrl: String
},{timestamps: true});

const contactModel = mongoose.models.contact || mongoose.model("contact", contactSchema);

export default contactModel;