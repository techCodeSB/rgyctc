import Header from "@/components/MyCenterHeader";
import Sidebar from "@/components/Sidebar";

export default function Dashboard() {

    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />

            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-2">
                    <div className="w-full flex items-center justify-center mt-20">
                        <img src="/center_welcome.png" alt="" className="h-60"/>
                    </div>
                </main>
            </div>
        </div>
    );
}