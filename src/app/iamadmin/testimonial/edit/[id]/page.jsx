"use client";
import Field from "@/components/iamadmin/Field";
import Header from "@/components/iamadmin/Header";
import Section from "@/components/iamadmin/Section";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaSave } from "react-icons/fa";



export default function TestimonialEdit() {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [form, setForm] = useState({
        name: "", designation: "", stars: 0, description: "", status: true
    });

    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = `/api/testimonial/${id}`;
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


    const handleSubmit = async () => {
        try {
            setLoading(true);
            const URL = `/api/testimonial/${id}`;
            const req = await fetch(URL, {
                method: 'PATCH',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });
            const res = await req.json();
            if (req.status !== 200) {
                return toast(res.err || "error", "error");
            }

            return toast(res.msg || "Update successfully", "success");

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
                        <Section title="Edit Testimonial">
                            <div className="w-full flex flex-col md:flex-row items-center gap-4">
                                <Field label="Name *"
                                    className="w-full"
                                    value={form.name}
                                    onChange={set("name")}
                                />
                                <Field label="Designation *"
                                    className="w-full"
                                    value={form.designation}
                                    onChange={set("designation")}
                                />
                            </div>
                            <Field textarea={true}
                                label="Description *"
                                value={form.description}
                                onChange={set("description")}
                            />
                            <div className="w-full flex flex-col md:flex-row gap-4">
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-slate-500 mb-1">Stars *</label>
                                    <select
                                        onChange={(e) => {
                                            setForm({
                                                ...form,
                                                stars: e.target.value
                                            })
                                        }}
                                        value={form.stars}
                                        className="w-full focus:border-violet-700 rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none">
                                        <option value={1}>1</option>
                                        <option value={2}>2</option>
                                        <option value={3}>3</option>
                                        <option value={4}>4</option>
                                        <option value={5}>5</option>
                                    </select>
                                </div>
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-slate-500 mb-1">Status</label>
                                    <select
                                        onChange={(e) => {
                                            setForm({
                                                ...form,
                                                status: e.target.value
                                            })
                                        }}
                                        value={form.status}
                                        className="w-full focus:border-violet-700 rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none">
                                        <option value={true}>Active</option>
                                        <option value={false}>In active</option>
                                    </select>
                                </div>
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

