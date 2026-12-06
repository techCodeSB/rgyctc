export const dynamic = "force-dynamic";
import CenterStudentTable from "@/components/CenterStudentTable";
import Header from "@/components/MyCenterHeader";
import Sidebar from "@/components/Sidebar";
import { headers } from "next/headers";
import dbConnect from '@/lib/connection';
import centerModel from "@/models/center";


const getData = async () => {
    try {
        await dbConnect()
        const headersList = await headers();
        const centerId = headersList.get("x-center-id");

        const data = await centerModel.findOne({ _id: centerId }).lean();

        return { data, centerId };
    } catch (err) {
        return null
    }
}

export default async function ManageStudent() {
    const { data, centerId } = await getData();


    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-4">
                    <CenterStudentTable
                        centerId={centerId}
                    />
                </main>
            </div>
        </div>
    );
}

