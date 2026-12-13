"use client";
import Footer from "@/components/iamadmin/Footer";
import Header from "@/components/iamadmin/Header";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useState } from "react";
import {
    FaUser, FaFileAlt,
} from "react-icons/fa";

const stats = [
    { label: "Total Teacher", value: 15, color: "bg-amber-400", icon: FaUser },
    { label: "Total Student", value: 1426, color: "bg-pink-500", icon: FaUser },
    { label: "New Center Requested", value: 25, color: "bg-amber-400", icon: FaFileAlt },
];

export default function Dashboard() {
    const [mobileOpen, setMobileOpen] = useState(false);



    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {stats.map(({ label, value, color, icon: Icon }) => (
                            <div key={label} className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
                                <div className={`w-14 h-14 rounded-full ${color} flex items-center justify-center shrink-0`}>
                                    <Icon size={22} className="text-white" />
                                </div>
                                <div className="text-right flex-1">
                                    <p className="text-3xl font-bold text-slate-700">{value}</p>
                                    <p className="text-sm text-slate-400">{label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
                {/* <Footer/> */}
            </div>
        </div>
    );
}