import mongoose from 'mongoose';


const courseSchema = new mongoose.Schema({
    courseName: {
        type: String,
        index: true
    },
    courseImg: String,
    category:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'course_categories'
    },
    duration: String,
    eligiblity: String,
    semOneSubject: {
        type:String,
        default: null
    },
    semTwoSubject:{
        type:String,
        default: null
    },
    isFeatured: {
        type: Boolean,
        default: false
    },
    status: {
        type: Boolean,
        default: true
    }
},{timestamps: true});

const courseModel = mongoose.models['course'] || mongoose.model("course", courseSchema);

export default courseModel;