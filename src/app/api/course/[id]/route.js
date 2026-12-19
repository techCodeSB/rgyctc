import { NextResponse as res } from "next/server";
import dbConnect from "@/lib/connection";
import courseModel from "@/models/course";
import studentModel from "@/models/student";



export async function GET(req, { params }) {
    try {
        await dbConnect();

        const { id } = await params;

        const data = await courseModel.findById(id);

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

        // Check course belong student or not;
        const isCourseInStudent = await studentModel.find({
            courseId: id
        })

        if (isCourseInStudent) {
            return res.json({ err: "Course is not deleted, Student belong to this course" }, { status: 400 });
        }

        const data = await courseModel.findByIdAndDelete(id);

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

        const { courseName, category, eligiblity, duration, details, status, courseImg,
            isFeatured, semOneSubject, semTwoSubject
        } = await req.json();

        if ([courseName, category, eligiblity, duration].some((field) => !field || field === "")) {
            return res.json({ err: "required fields are empty!" }, { status: 400 })
        }

        // Check existance;
        const isExist = await courseModel.findOne({ courseName, _id: { $ne: id } });
        if (isExist) {
            return res.json({ err: "This Course already exists" }, { status: 409 })
        }

        const update = await courseModel.updateOne({ _id: id }, {
            $set: {
                courseName, category, eligiblity, duration, details, status, courseImg,
                isFeatured, semOneSubject, semTwoSubject
            }
        })

        if (update.modifiedCount === 0) {
            return res.json({ err: "Course not update!" }, { status: 500 })
        }

        return res.json({ msg: "Update successfully" }, { status: 200 })

    } catch (err) {
        console.log(err)
        return res.json({ err: "Something went wrong" }, { status: 500 })
    }
}