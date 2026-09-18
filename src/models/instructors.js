import mongoose from 'mongoose'


const instructorsSchema = new mongoose.Schema({
   name: String,
   designation: String,
   customDesignation: String,
   description: String,
   image: String,
   fb: String,
   twitter: String,
   linkedIn: String,
   isFeatured: {
      type: String,
      default: "no"
   }
}, { timestamps: true });

const instructorsModel = mongoose.models.instructors || mongoose.model("instructors", instructorsSchema);

export default instructorsModel;