import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import bannerModel from "@/models/banner";



export async function GET(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

        const data = await bannerModel.findById(id);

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

        const data = await bannerModel.findByIdAndDelete(id);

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
        console.log("id is", id)

        const { page, bannerTitle, bannerSubtitle, bannerImg } = await req.json();

        if (!page) {
            return res.json({ err: "Banner title is required" }, { status: 400 })
        }

        const update = await bannerModel.updateOne({ _id: id }, {
            $set: {
                page, bannerTitle, bannerSubtitle, bannerImg
            }
        })

        if (update.modifiedCount === 0) {
            return res.json({ err: "Banner not update!" }, { status: 500 })
        }

        return res.json({ msg: "Update successfully" }, { status: 200 })

    } catch (err) {
        console.log(err)
        return res.json({ err: "Something went wrong" }, { status: 500 })
    }
}