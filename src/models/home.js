import mongoose from 'mongoose'


const homeSchema = new mongoose.Schema({
    aboutTitle: String,
    aboutDesc: String,
    aboutImg: String,

    openAdmissionTitle: String,
    openAdmissionSubtitle: String,
    openAdmissionDesc: String,

    topCategoryTitle: String,
    topCategorySubtitle: String,

    trainingTitle: String,
    trainingDesc: String,
    trainingCards: [
        {
            title: String,
            desc: String,
            img: String
        }
    ],

    verificationTitle: String,
    verificationDesc: String,
    verificationCards:[
        {
            icon: String,
            title: String,
            subtitle: String
        }
    ],

    facultyTitle: String,
    facultyDesc: String,

    testimonialTitle: String,
    testimonialDesc: String,

    registrationTitle: String
}, { timestamps: true });

const homeModel = mongoose.models.home || mongoose.model("home", homeSchema);

export default homeModel;