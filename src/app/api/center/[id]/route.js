import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import centerModel from "@/models/center";



export async function GET(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

        const data = await centerModel.findById(id);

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

        const data = await centerModel.findByIdAndDelete(id);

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

        const { centerName, directorName, email, phone, address,
            city, pinCode, state, status, password } = await req.json();

        if ([centerName, directorName, email, phone, address,
            city, pinCode, state, password].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 })
        }

        const update = await centerModel.updateOne({ _id: id }, {
            $set: {
                centerName, directorName, email, phone, address,
                city, pinCode, state, status, password
            }
        })

        if (update.modifiedCount === 0) {
            return res.json({ err: "Center not update!" }, { status: 500 })
        }

        return res.json({ msg: "Update successfully" }, { status: 200 })

    } catch (err) {
        console.log(err)
        return res.json({ err: "Something went wrong" }, { status: 500 })
    }
}