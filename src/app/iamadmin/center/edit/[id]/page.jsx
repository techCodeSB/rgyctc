"use client";
import Field from "@/components/iamadmin/Field";
import Header from "@/components/iamadmin/Header";
import Section from "@/components/iamadmin/Section";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaSave } from "react-icons/fa";
import { indianStatesAndUTs } from '@/utils/state';



export default function CenterEdit() {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [form, setForm] = useState({
        centerName: "", directorName: "", email: "", phone: "", address: "",
        city: "", pinCode: "", state: "", status: true, password: ""
    });

    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = `/api/center/${id}`;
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
            const URL = `/api/center/${id}`;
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
                        <Section title="Edit Center">
                            <div className="w-full flex items-center flex-col md:flex-row gap-4">
                                <Field label="Center Name *"
                                    value={form.centerName}
                                    onChange={set("centerName")}
                                    className="w-full"
                                />
                                <Field label="Director Name *"
                                    value={form.directorName}
                                    onChange={set("directorName")}
                                    className="w-full"
                                />
                            </div>
                            <div className="w-full flex items-center flex-col md:flex-row gap-4">
                                <Field label="Email *"
                                    value={form.email}
                                    onChange={set("email")}
                                    className="w-full"
                                />
                                <Field label="Phone *"
                                    value={form.phone}
                                    onChange={set("phone")}
                                    className="w-full"
                                />
                            </div>

                            <div className="w-full flex items-center flex-col md:flex-row gap-4">
                                <Field label="Institute City *"
                                    value={form.city}
                                    onChange={set("city")}
                                    className="w-full"
                                />
                                <Field label="Institute Pin Code *"
                                    value={form.pinCode}
                                    onChange={set("pinCode")}
                                    className="w-full"
                                />
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">State*</label>
                                    <select
                                        className="w-full focus:border-violet-700 rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none resize-none"
                                        value={form.state}
                                        onChange={set("state")}
                                    >
                                        <option value="">Select</option>
                                        {
                                            indianStatesAndUTs.map((s, i) => {
                                                return <option value={s} key={i}>{s}</option>
                                            })
                                        }
                                    </select>
                                </div>
                            </div>
                            <Field label="Institute Address *"
                                textarea={true}
                                value={form.address}
                                onChange={set("address")}
                            />
                            <div className="w-full flex flex-col md:flex-row gap-4">
                                <Field label="Password *"
                                    value={form.password}
                                    onChange={set("password")}
                                    className="w-full"
                                />
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-slate-500 mb-1">Status *</label>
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

