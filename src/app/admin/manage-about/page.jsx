"use client";
import Field from "@/components/admin/Field";
import Footer from "@/components/admin/Footer";
import Header from "@/components/admin/Header";
import Section from "@/components/admin/Section";
import Sidebar from "@/components/admin/Sidebar";
import { useToast } from "@/components/toast";
import { useEffect, useState } from "react";
import { FaPlus, FaTrash, FaSave } from "react-icons/fa";



export default function AboutPage() {
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [form, setForm] = useState({
        bannerTitle: "", bannerSubtitle: "", aboutTitle: "", aboutDescription: "", aboutImage: "", historyTitle: "",
        historyDescription: "", historyData: [{ title: "", year: "", description: "" }], missionTitle: "",
        missionDescription: "", visionTitle: "", visionDescription: "", principleTitle: "", principleDescription: "",
        principleData: [{ title: "", description: "" }], mangmentTitle: "", managmentDescription: "",
    });



    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = "/api/about";
                const req = await fetch(URL);
                const res = await req.json();
                if (req.status !== 200) {
                    return toast(res.err || "error", "error");
                }

                setForm(res.data)

            } catch (err) {
                console.log(err)
                return toast("Something went wrong", "error")
            } finally {
                setLoading(false)
            }
        })()
    }, [])


    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const setArr = (key, i, field) => (e) => {
        const arr = [...form[key]];
        arr[i] = { ...arr[i], [field]: e.target.value };
        setForm({ ...form, [key]: arr });
    };

    const addRow = (key, empty) => setForm({ ...form, [key]: [...form[key], empty] });

    const removeRow = (key, i) => setForm({ ...form, [key]: form[key].filter((_, idx) => idx !== i) });

    const handleSubmit = async () => {
        try {
            setLoading(true);
            const URL = "/api/about";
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

            return toast(res.msg || "Create successfully", "success");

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

                        {/* About */}
                        <Section title="About Section">
                            <Field label="About Title" value={form.aboutTitle} onChange={set("aboutTitle")} />
                            <Field label="About Description" value={form.aboutDescription} onChange={set("aboutDescription")} textarea />
                            <Field label="About Image URL" value={form.aboutImage} onChange={set("aboutImage")} />
                        </Section>

                        {/* History */}
                        <Section title="History Section">
                            <Field label="History Title" value={form.historyTitle} onChange={set("historyTitle")} />
                            <Field label="History Description" value={form.historyDescription} onChange={set("historyDescription")} textarea />

                            <div className="space-y-3 mt-4">
                                {form.historyData.map((item, i) => (
                                    <div key={i} className="bg-[#faf8f4] border border-slate-200 rounded-lg p-4 relative">
                                        <button
                                            type="button"
                                            onClick={() => removeRow("historyData", i)}
                                            className="absolute top-3 right-3 text-slate-400 hover:text-red-500"
                                        >
                                            <FaTrash size={14} />
                                        </button>
                                        <div className="grid sm:grid-cols-2 gap-3">
                                            <Field label="Title" value={item.title} onChange={setArr("historyData", i, "title")} />
                                            <Field label="Year" value={item.year} onChange={setArr("historyData", i, "year")} />
                                        </div>
                                        <Field label="Description" value={item.description} onChange={setArr("historyData", i, "description")} textarea className="mt-3" />
                                    </div>
                                ))}
                            </div>
                            <AddButton onClick={() => addRow("historyData", { title: "", year: "", description: "" })} label="Add History Item" />
                        </Section>

                        {/* Mission */}
                        <Section title="Mission Section">
                            <Field label="Mission Title" value={form.missionTitle} onChange={set("missionTitle")} />
                            <Field label="Mission Description" value={form.missionDescription} onChange={set("missionDescription")} textarea />
                        </Section>

                        {/* Vision */}
                        <Section title="Vision Section">
                            <Field label="Vision Title" value={form.visionTitle} onChange={set("visionTitle")} />
                            <Field label="Vision Description" value={form.visionDescription} onChange={set("visionDescription")} textarea />
                        </Section>

                        {/* Principle */}
                        <Section title="Principle Section">
                            <Field label="Principle Title" value={form.principleTitle} onChange={set("principleTitle")} />
                            <Field label="Principle Description" value={form.principleDescription} onChange={set("principleDescription")} textarea />

                            <div className="space-y-3 mt-4">
                                {form.principleData.map((item, i) => (
                                    <div key={i} className="bg-[#faf8f4] border border-slate-200 rounded-lg p-4 relative">
                                        <button
                                            type="button"
                                            onClick={() => removeRow("principleData", i)}
                                            className="absolute top-3 right-3 text-slate-400 hover:text-red-500"
                                        >
                                            <FaTrash size={14} />
                                        </button>
                                        <Field label="Title" value={item.title} onChange={setArr("principleData", i, "title")} />
                                        <Field label="Description" value={item.description} onChange={setArr("principleData", i, "description")} textarea className="mt-3" />
                                    </div>
                                ))}
                            </div>
                            <AddButton onClick={() => addRow("principleData", { title: "", description: "" })} label="Add Principle Item" />
                        </Section>

                        {/* Management */}
                        <Section title="Management Section" last>
                            <Field label="Management Title" value={form.mangmentTitle} onChange={set("mangmentTitle")} />
                            <Field label="Management Description" value={form.managmentDescription} onChange={set("managmentDescription")} textarea />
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
                {/* <Footer /> */}
            </div>
        </div>
    );
}

function AddButton({ onClick, label }) {
    return (
        <button
            onClick={onClick}
            className="mt-3 flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-800 cursor-pointer"
        >
            <FaPlus size={13} /> {label}
        </button>
    );
}
