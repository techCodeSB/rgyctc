import mongoose from 'mongoose'


const testimonialSchema = new mongoose.Schema({
    name: String,
    designation: String,
    description: String,
    stars: Number,
    status: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const testimonialModel = mongoose.models.testimonial || mongoose.model("testimonial", testimonialSchema);

export default testimonialModel;