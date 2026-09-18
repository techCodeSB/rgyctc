import mongoose from 'mongoose';


const courseSchema = new mongoose.Schema({
    courseName: String,
    courseImg: String,
    category:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'course_categories'
    },
    duration: String,
    eligiblity: String,
    details: {
        type: String,
        default: null
    },
    status: {
        type: Boolean,
        default: true
    }
},{timestamps: true});

const courseModel = mongoose.models['course'] || mongoose.model("course", courseSchema);

export default courseModel;