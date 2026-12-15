"use client";
import Field from "@/components/iamadmin/Field";
import Header from "@/components/iamadmin/Header";
import Section from "@/components/iamadmin/Section";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useEffect, useState } from "react";
import { FaSave, FaUser } from "react-icons/fa";



export default function Profile() {
    const [loading, setLoading] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false)
    const toast = useToast();
    const [savedPhoto, setSavedPhoto] = useState("");
    const [processingPhoto, setProcessingPhoto] = useState(false);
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
                setSavedPhoto(res.data.profileImg || "");

            } catch (err) {
                return toast("Something went wrong", "error")
            } finally {
                setLoading(false)
            }
        })()
    }, [])

    const set = (key) => (e) => {
        const value = e.target.value;
        setForm(prev => ({ ...prev, [key]: value }));
    };

    const changePhoto = async (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 1024 * 1024) {
            return toast("Choose a JPG, PNG or WebP image up to 1 MB.", "error");
        }

        setProcessingPhoto(true);
        let image;
        try {
            image = await createImageBitmap(file);
            const canvas = document.createElement("canvas");
            const size = Math.min(image.width, image.height);
            canvas.width = canvas.height = Math.min(size, 512);
            canvas.getContext("2d").drawImage(image,
                (image.width - size) / 2, (image.height - size) / 2, size, size,
                0, 0, canvas.width, canvas.height);
            const profileImg = canvas.toDataURL("image/webp", 0.9);
            setForm(prev => ({ ...prev, profileImg }));
        } catch {
            toast("Could not read this image. Please choose another.", "error");
        } finally {
            image?.close();
            setProcessingPhoto(false);
        }
    };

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

            setSavedPhoto(form.profileImg || "");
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
                <Header profileImg={savedPhoto} />
                <main className="flex-1 overflow-y-auto p-4">
                    <div className="bg-white rounded-lg shadow p-5! sm:p-8 space-y-8 w-full">
                        <Section title="Profile">
                            <div className="flex items-center gap-4">
                                <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-full bg-slate-100 text-slate-400">
                                    {form.profileImg ? (
                                        <img src={form.profileImg} alt="Profile preview" className="size-full object-cover" />
                                    ) : <FaUser size={32} />}
                                </div>
                                <div>
                                    <label className="inline-block cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 focus-within:ring-2">
                                        {processingPhoto ? "Processing..." : "Change picture"}
                                        <input type="file" className="sr-only" accept="image/jpeg,image/png,image/webp"
                                            disabled={loading || processingPhoto} onChange={changePhoto} />
                                    </label>
                                    <p className="mt-1 text-xs text-slate-500">JPG, PNG or WebP up to 1 MB</p>
                                </div>
                            </div>
                            <div className="w-full flex items-center flex-col md:flex-row gap-4">
                                <Field label="Full name *"
                                    value={form.name}
                                    onChange={set("name")} className="w-full"
                                />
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
                                label="Registration Amount"
                                type="number"
                                value={form.certificateMarksheetAmount}
                                onChange={set("certificateMarksheetAmount")}
                                className="w-full"
                            />
                        </Section>


                        <div className="flex justify-end">
                            <button
                                onClick={handleSubmit}
                                disabled={loading || processingPhoto}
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

