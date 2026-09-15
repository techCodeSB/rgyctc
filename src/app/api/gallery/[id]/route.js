import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import galleryModel from "@/models/gallery";



export async function GET(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

        const data = await galleryModel.findById(id);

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

        const data = await galleryModel.findByIdAndDelete(id);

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

        const { img, type, status } = await req.json();

        if ([img, type].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 })
        }

        const update = await galleryModel.updateOne({ _id: id }, {
            $set: {
                img, type, status 
            }
        })

        if (update.modifiedCount === 0) {
            return res.json({ err: "Gallery not update!" }, { status: 500 })
        }

        return res.json({ msg: "Update successfully" }, { status: 200 })

    } catch (err) {
        console.log(err)
        return res.json({ err: "Something went wrong" }, { status: 500 })
    }
}