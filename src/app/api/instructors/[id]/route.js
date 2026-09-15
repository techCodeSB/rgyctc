import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import instructorsModel from "@/models/instructors";



export async function GET(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

        const data = await instructorsModel.findById(id);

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

        const data = await instructorsModel.findByIdAndDelete(id);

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

        const { name, designation, description, fb, twitter,
            linked_in, image, isFeatured, customDesignation } = await req.json();

        if ([name, designation, description, image].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 })
        }

        const update = await instructorsModel.updateOne({ _id: id }, {
            $set: {
                name, designation, description, fb, twitter,
                linked_in, image, isFeatured, customDesignation
            }
        })

        if (update.modifiedCount === 0) {
            return res.json({ err: "Instructor not update!" }, { status: 500 })
        }

        return res.json({ msg: "Update successfully" }, { status: 200 })

    } catch (err) {
        console.log(err)
        return res.json({ err: "Something went wrong" }, { status: 500 })
    }
}