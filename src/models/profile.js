const mongoose = require("mongoose");


const profileSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    password: String,
    address: String,
    fbUrl: String,
    instaUrl: String,
    xUrl: String,
    profileImg: String,
    certificateMarksheetAmount: Number
}, {timestamps: true})

const profileModel = mongoose.models.profile || mongoose.model("profile", profileSchema);

module.exports = profileModel;