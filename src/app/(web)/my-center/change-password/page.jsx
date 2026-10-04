import Header from "@/components/MyCenterHeader";
import Sidebar from "@/components/Sidebar";
import ChangeCenterPassword from "@/components/ChangeCenterPassword";


export default async function ChangePassword() {
    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-4 flex items-center justify-center">
                    <div className="bg-white w-xl rounded-lg shadow p-5 space-y-8">
                        <ChangeCenterPassword/>
                    </div>
                </main>
            </div>
        </div>
    );
}