export const dynamic = "force-dynamic";
import Header from "@/components/MyCenterHeader";
import Sidebar from "@/components/Sidebar";
import { headers } from "next/headers";
import dbConnect from '@/lib/connection';
import centerModel from "@/models/center";
import ExamMarksForm from "@/components/ExamMarksForm";
import studentModel from "@/models/student";

const getData = async () => {
    try {
        await dbConnect()
        const headersList = await headers();
        const centerId = headersList.get("x-center-id");
        const students = await studentModel.find({ centerId, status: true }).lean();

        return { students };
    } catch (err) {
        return null
    }
}



export default async function ExamMarks() {
    const { students } = await getData();


    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />

            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-4">
                    <div className="bg-white w-full md:w-[60%] mx-auto rounded-lg shadow p-6 sm:p-8 space-y-8">
                        <ExamMarksForm
                            student={JSON.parse(JSON.stringify(students))}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}