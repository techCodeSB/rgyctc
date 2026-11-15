import Header from "@/components/MyCenterHeader";
import Sidebar from "@/components/Sidebar";
import { headers } from "next/headers";
import dbConnect from '@/lib/connection';
import CenterPaymentTable from "@/components/CenterPaymentTable";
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


export default async function Payments() {
    const { data, centerId } = await getData();

    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />

            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-4">
                    <div className="bg-white rounded-lg shadow p-6 sm:p-8 space-y-8">
                        <p className="uppercase text-green-700 font-bold bg-gray-100 p-2 rounded">
                            CURRENT BALANCE: {data.balance}
                        </p>
                        <CenterPaymentTable
                            centerId={centerId}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}