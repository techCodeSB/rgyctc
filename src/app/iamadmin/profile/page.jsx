"use client";
import Field from "@/components/iamadmin/Field";
import Header from "@/components/iamadmin/Header";
import Section from "@/components/iamadmin/Section";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useEffect, useState } from "react";
import { FaSave } from "react-icons/fa";



export default function Profile() {
    const [loading, setLoading] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false)
    const toast = useToast();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [form, setForm] = useState({
        name: "", email: "", phone: "", address: "", fbUrl: "", instaUrl: "", xUrl: "", profileImg: "",
        certificateMarksheetAmount: ""
    });
    const [password, setPassword] = useState({ currentPassword: '', newPassword: "", confirmPassword: '' });



    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = `/api/profile`;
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
            const URL = "/api/profile";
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

            return toast(res.msg || "Update successfully", "success");

        } catch (err) {
            return toast("Something went wrong", "error")
        } finally {
            setLoading(false)
        }
    };

    const handleChangePassword = async () => {
        if (password.newPassword !== password.confirmPassword) {
            return toast("Confirm password not match", "error");
        }

        try {
            setPasswordLoading(true);
            const URL = "/api/profile/password";
            const req = await fetch(URL, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(password)
            });
            const res = await req.json();
            if (req.status !== 201) {
                return toast(res.err || "error", "error");
            }

            return toast(res.msg || "Update successfully", "success");

        } catch (err) {
            return toast("Something went wrong", "error")
        } finally {
            setPasswordLoading(false)
        }
    };



    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-4">
                    <div className="bg-white rounded-lg shadow p-5! sm:p-8 space-y-8 w-full">
                        <Section title="Profile">
                            <Field label="Full name *" value={form.name} onChange={set("name")} />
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
                                <Field label="Facebook URL"
                                    value={form.fbUrl}
                                    onChange={set("fbUrl")}
                                    className="w-full"
                                />
                                <Field label="Instagram URL"
                                    value={form.instaUrl}
                                    onChange={set("instaUrl")}
                                    className="w-full"
                                />
                                <Field label="X URL"
                                    value={form.xUrl}
                                    onChange={set("xUrl")}
                                    className="w-full"
                                />
                            </div>
                            <Field textarea={true} label="Address" value={form.address} onChange={set("address")} />
                        </Section>

                        <Section title={"Payment Setting"}>
                            <Field 
                                label="Marksheet & Certificate Amount"
                                type="number"
                                value={form.certificateMarksheetAmount}
                                onChange={set("certificateMarksheetAmount")}
                                className="w-full"
                            />
                        </Section>


                        <div className="flex justify-end">
                            <button
                                onClick={handleSubmit}
                                className="cursor-pointer flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-lg shadow transition"
                            >
                                <FaSave size={14} /> {loading ? "Saveing..." : "Save Changes"}
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 sm:p-8 space-y-8 mt-5 w-full">
                        <Section title="Change Password">
                            <Field label="Current Password *"
                                type="password"
                                value={password.currentPassword}
                                onChange={(e) => setPassword({ ...password, currentPassword: e.target.value })}
                            />
                            <Field label="New Password *"
                                type="password"
                                value={password.newPassword}
                                onChange={(e) => setPassword({ ...password, newPassword: e.target.value })}
                            />
                            <Field label="Confirm Password *"
                                type="password"
                                value={password.confirmPassword}
                                onChange={(e) => setPassword({ ...password, confirmPassword: e.target.value })}
                            />
                        </Section>


                        <div className="flex justify-end">
                            <button
                                onClick={handleChangePassword}
                                className="cursor-pointer flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-lg shadow transition"
                            >
                                <FaSave size={14} /> {passwordLoading ? "Saveing..." : "Save Changes"}
                            </button>
                        </div>
                    </div>
                </main>

            </div>
        </div>
    );
}

