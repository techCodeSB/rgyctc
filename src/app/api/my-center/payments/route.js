import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import paymentsModel from "@/models/payments";
import mongoose from "mongoose";
import centerModel from "@/models/center";
import paymentModel from "@/models/payments";


export async function GET(req) {
    try {
        await dbConnect();

        const { searchParams } = new URL(req.url);
        const page = parseInt(searchParams.get("page")) || 1;
        const limit = parseInt(searchParams.get("limit")) || 10;
        const centerId = searchParams.get("centerId");
        const paymentStatus = searchParams.get("status");
        const depositDate = searchParams.get("depositDate");
        const skip = (page - 1) * limit;

        const filter = {}
        if (centerId) {
            filter.centerId = new mongoose.Types.ObjectId(centerId)
        }
        if (paymentStatus) {
            filter.requestStatus = paymentStatus;
        }
        if (depositDate) {
            const start = new Date(depositDate);
            start.setHours(0, 0, 0, 0);

            const end = new Date(depositDate);
            end.setHours(23, 59, 59, 999);

            filter.depositDate = {
                $gte: start,
                $lte: end
            };
        }

        const [data, total] = await Promise.all([
            paymentsModel.find(filter).skip(skip).limit(limit).sort({ _id: -1 }).populate('centerId'),
            paymentsModel.countDocuments()
        ]);

        return res.json({
            data,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }, { status: 200 });

    } catch (err) {
        console.log(err)
        return res.json({ err: "Something went wrong" }, { status: 500 });
    }
}

export async function PATCH(req) {
    try {
        await dbConnect();

        const { centerId, paymentId, status } = await req.json();

        if ([centerId, status].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 })
        }

        const center = await centerModel.findOne({ _id: centerId });
        if (!center) {
            return res.json({ err: "Center not found" }, { status: 404 })
        }

        const getPayment = await paymentModel.findOne({ _id: paymentId });
        if (!getPayment) {
            return res.json({ err: "Payment data not found" }, { status: 404 })
        }

        let paymentStatus, msg;

        if (status === "1") {
            paymentStatus = "approve";
            msg = "Payment request successfully approved";

            // Increment amount;
            const updateAmount = await centerModel.updateOne({ _id: centerId }, {
                $inc: {
                    balance: Number(getPayment.amount)
                }
            })

            if (!updateAmount) {
                return res.json({ err: "Payment approve failed!" }, { status: 500 })
            }
        } else {
            paymentStatus = "reject";
            msg = "Payment request successfully rejected";
        }

        const update = await paymentsModel.updateOne({ _id: paymentId, centerId }, {
            $set: {
                requestStatus: paymentStatus
            }
        })

        if (update.modifiedCount === 0) {
            return res.json({ err: "Payment request not update!" }, { status: 500 })
        }

        return res.json({ msg }, { status: 200 })

    } catch (err) {
        return res.json({ err: "Something went wrong" }, { status: 500 })
    }
}