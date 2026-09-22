import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import centerRequestModel from "@/models/centerRequest";



export async function GET(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

        const data = await centerRequestModel.findById(id);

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

        const data = await centerRequestModel.findByIdAndDelete(id);

        if (!data) {
            return res.json({ err: "Not found" }, { status: 404 });
        }

        return res.json({ data }, { status: 200 });

    } catch (err) {
        return res.json({ err: "Something went wrong" }, { status: 500 });
    }
}
