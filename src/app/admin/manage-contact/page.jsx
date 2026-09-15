"use client";
import Field from "@/components/admin/Field";
import Footer from "@/components/admin/Footer";
import Header from "@/components/admin/Header";
import Section from "@/components/admin/Section";
import Sidebar from "@/components/admin/Sidebar";
import { useToast } from "@/components/toast";
import { useEffect, useState } from "react";
import { FaPlus, FaSave } from "react-icons/fa";



export default function ManageContact() {
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [form, setForm] = useState({
        bannerTitle: "", bannerSubtitle: "", sectionTitle: "", sectionDesc: "",
        address: "", phone: "", email: "", mapUrl: ""
    });



    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = "/api/contact";
                const req = await fetch(URL);
                const res = await req.json();
                if (req.status !== 200) {
                    return toast(res.err || "error", "error");
                }

                setForm(res.data)

            } catch (err) {
                return toast("Something went wrong", "error")
            } finally {
                setLoading(false)
            }
        })()
    }, [])

    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const handleSubmit = async () => {
        try {
            setLoading(true);
            const URL = "/api/contact";
            const req = await fetch(URL, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });
            const res = await req.json();
            if (req.status !== 201) {
                return toast(res.err || "error", "error");
            }

            return toast(res.msg || "Insert successfully", "success");

        } catch (err) {
            return toast("Something went wrong", "error")
        } finally {
            setLoading(false)
        }
    };



    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-4">
                    <div className="bg-white rounded-lg shadow p-6 sm:p-8 space-y-8">

                        {/* Banner */}
                        <Section title="Banner Section">
                            <Field label="Banner Title" value={form.bannerTitle} onChange={set("bannerTitle")} />
                            <Field label="Banner Subtitle" value={form.bannerSubtitle} onChange={set("bannerSubtitle")} />
                        </Section>

                        {/* Banner */}
                        <Section title="Contact Details">
                            <Field label="Section Title" value={form.sectionTitle} onChange={set("sectionTitle")} />
                            <Field label="Section Description" value={form.sectionDesc} onChange={set("sectionDesc")} />
                            <Field label="Address" value={form.address} textarea={true} onChange={set("address")} />

                            <div className="w-full flex items-center gap-4">
                                <Field label="Phone" value={form.phone}
                                    onChange={set("phone")}
                                    className="w-full"
                                />
                                <Field label="Email" value={form.email}
                                    onChange={set("email")}
                                    className="w-full"
                                />
                            </div>
                            <Field label="Map URL" value={form.mapUrl} onChange={set("mapUrl")} />
                        </Section>

                        <div className="flex justify-end pt-2">
                            <button
                                onClick={handleSubmit}
                                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-lg shadow transition"
                            >
                                <FaSave size={14} /> {loading ? "Saveing..." : "Save Changes"}
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
