import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import testimonialModel from "@/models/testimonial";



export async function GET(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

        const data = await testimonialModel.findById(id);

        if (!data) {
            return res.json({ err: "Not found" }, { status: 404 });
        }

        return res.json({ data }, { status: 200 });

    } catch (err) {
        return res.json({ err: "Something went wrong" }, { status: 500 });
    }
}


export async function DELETE(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

        const data = await testimonialModel.findByIdAndDelete(id);

        if (!data) {
            return res.json({ err: "Not found" }, { status: 404 });
        }

        return res.json({ data }, { status: 200 });

    } catch (err) {
        return res.json({ err: "Something went wrong" }, { status: 500 });
    }
}

export async function PATCH(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

        const { name, designation, description, stars, status } = await req.json();

        if ([name, designation, description].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 })
        }

        const update = await testimonialModel.updateOne({ _id: id }, {
            $set: {
                name, designation, description, stars, status
            }
        })

        if (update.modifiedCount === 0) {
            return res.json({ err: "Testimonial not update!" }, { status: 500 })
        }

        return res.json({ msg: "Update successfully" }, { status: 200 })

    } catch (err) {
        return res.json({ err: "Something went wrong" }, { status: 500 })
    }
}