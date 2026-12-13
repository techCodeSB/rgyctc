"use client";
import Field from "@/components/iamadmin/Field";
import Header from "@/components/iamadmin/Header";
import Section from "@/components/iamadmin/Section";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { MdFileDownload } from "react-icons/md";



export default function CenterEdit() {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [data, setData] = useState(null)


    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = `/api/center-request/${id}`;
                const req = await fetch(URL);
                const res = await req.json();
                if (req.status !== 200) {
                    return toast(res.err || "error", "error");
                }
                setData(res.data)

            } catch (err) {
                return toast("Something went wrong", "error")
            } finally {
                setLoading(false)
            }
        })()
    }, [])



    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-4">
                    <div className="bg-white rounded-lg shadow grid grid-cols-2 md:grid-cols-4 p-6 gap-6">
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Center Name</h1>
                            <p className="text-slate-600 text-[13px]">{data?.name}</p>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Name of the Center Head</h1>
                            <p className="text-slate-600 text-[13px]">{data?.centerHead}</p>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Email Id</h1>
                            <p className="text-slate-600 text-[13px]">{data?.email}</p>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Phone Number</h1>
                            <p className="text-slate-600 text-[13px]">{data?.phone}</p>
                        </div>


                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Home Address</h1>
                            <p className="text-slate-600 text-[13px]">{data?.homeAdd}</p>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Home City</h1>
                            <p className="text-slate-600 text-[13px]">{data?.homeCity}</p>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Home Zip Code</h1>
                            <p className="text-slate-600 text-[13px]">{data?.homeZipCode}</p>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Home State</h1>
                            <p className="text-slate-600 text-[13px]">{data?.homeState}</p>
                        </div>


                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Institute Address</h1>
                            <p className="text-slate-600 text-[13px]">{data?.instituteAdd}</p>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Institute City</h1>
                            <p className="text-slate-600 text-[13px]">{data?.instituteCity}</p>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Institute Zip Code</h1>
                            <p className="text-slate-600 text-[13px]">{data?.instituteZipCode}</p>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">Institute State</h1>
                            <p className="text-slate-600 text-[13px]">{data?.instituteState}</p>
                        </div>

                        {/* Documents */}
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">
                                Profile Image
                                <a href={data?.instituteHedPhoto} download
                                    className="w-7 h-7 rounded ml-3  bg-blue-500 text-white">
                                    <MdFileDownload className="inline" />
                                </a>
                            </h1>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">
                                Voter Card
                                <a href={data?.voterImg} download
                                    className="w-10 h-10 ml-3 rounded bg-blue-500 text-white">
                                    <MdFileDownload className="inline" />
                                </a>
                            </h1>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">
                                Pan Card
                                <a href={data?.panImg} download
                                    className="w-10 h-10 ml-3 rounded bg-blue-500 text-white">
                                    <MdFileDownload className="inline" />
                                </a>
                            </h1>
                        </div>
                        <div className="w-full flex flex-col">
                            <h1 className="text-slate-900">
                                Bank Copy
                                <a href={data?.bankDepositImg} download
                                    className="w-10 h-10 ml-3 rounded bg-blue-500 text-white">
                                    <MdFileDownload className="inline" />
                                </a>
                            </h1>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

