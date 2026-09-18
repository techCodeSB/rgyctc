import mongoose from 'mongoose';


const courseCategorySchema = new mongoose.Schema({
    categoryName: String,
    status: {
        type: Boolean,
        default: true
    }
},{timestamps: true});

const courseCategoryModel = mongoose.models['course_categories'] || mongoose.model("course_categories", courseCategorySchema);

export default courseCategoryModel;