"use client";
import Field from "@/components/iamadmin/Field";
import Footer from "@/components/iamadmin/Footer";
import Header from "@/components/iamadmin/Header";
import Section from "@/components/iamadmin/Section";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useEffect, useState } from "react";
import { FaPlus, FaSave } from "react-icons/fa";



export default function SiteSetting() {
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [form, setForm] = useState({
        headerTitle: "", headerSubtitle: "", isoText: "", siteLogo: "", isoLogo: "", affiliationText: "",
        footerTitle: "", footerSubtitle: "", footerDesc: "", fbUrl: "", twitterUrl: "", youtubeUrl: ""
    });



    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = "/api/site-setting";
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
            const URL = "/api/site-setting";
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

            return toast(res.msg || "Setting Update successfully", "success");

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

                        {/* Header Section */}
                        <Section title="Header Section">
                            <Field label="Header Title" value={form.headerTitle} onChange={set("headerTitle")} />
                            <Field label="Header Subtitle" value={form.headerSubtitle} onChange={set("headerSubtitle")} />
                            <Field label="Header Description" value={form.isoText} onChange={set("isoText")} />
                            <div className="w-full flex gap-4 items-center">
                                <Field label="Header Logo URL" value={form.siteLogo} onChange={set("siteLogo")} className="w-full"/>
                                <Field label="Header ISO Logo URL" value={form.isoLogo} onChange={set("isoLogo")} className="w-full"/>
                            </div>
                            <Field label="Affiliations" value={form.affiliationText} onChange={set("affiliationText")} />
                        </Section>

                        {/* Footer Section */}
                        <Section title="Footer Section">
                            <Field label="Footer Title" value={form.footerTitle} onChange={set("footerTitle")} />
                            <Field label="Footer Subtitle" value={form.footerSubtitle} onChange={set("footerSubtitle")} />
                            <Field label="Footer Description" value={form.footerDesc} onChange={set("footerDesc")} />
                            <div className="w-full flex gap-4 items-center">
                                <Field label="Facebook Profile" value={form.fbUrl} onChange={set("fbUrl")} className="w-full"/>
                                <Field label="Twitter Profile" value={form.twitterUrl} onChange={set("twitterUrl")} className="w-full"/>
                                <Field label="Youtube Channel" value={form.youtubeUrl} onChange={set("youtubeUrl")} className="w-full"/>
                            </div>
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
