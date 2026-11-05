import mongoose from 'mongoose'


const centerSchema = new mongoose.Schema({
    centerName: String,
    directorName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    pinCode: String,
    state: String,
    centerId: String,
    password: String,
    balance: {
        type: Number,
        default: 0
    },
    status: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const centerModel = mongoose.models.center || mongoose.model("center", centerSchema);

export default centerModel;