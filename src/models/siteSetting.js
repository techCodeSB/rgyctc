const mongoose = require("mongoose");

const siteSettingSchema = new mongoose.Schema({
    headerTitle: String,
    headerSubtitle: String,
    isoText: String,
    siteLogo:String,
    isoLogo: String,
    affiliationText: String,
    footerTitle:String,
    footerSubtitle: String,
    footerDesc: String,
    fbUrl:String,
    twitterUrl:String,
    youtubeUrl: String,
}, {timestamps: true});

const siteSettingModel = mongoose.models['site_settings'] || mongoose.model("site_settings", siteSettingSchema);

module.exports = siteSettingModel;