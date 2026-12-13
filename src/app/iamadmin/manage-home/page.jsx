"use client";
import Field from "@/components/iamadmin/Field";
import Footer from "@/components/iamadmin/Footer";
import Header from "@/components/iamadmin/Header";
import Section from "@/components/iamadmin/Section";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useEffect, useState } from "react";
import { FaPlus, FaTrash, FaSave } from "react-icons/fa";



export default function HomePage() {
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [form, setForm] = useState({
        aboutTitle: "", aboutDesc: "", aboutImg: "", openAdmissionTitle: "", openAdmissionSubtitle: "",
        openAdmissionDesc: "", topCategoryTitle: "", topCategorySubtitle: "", trainingTitle: "", trainingDesc: "",
        trainingCards: [{ title: '', desc: '', img: '' }], verificationTitle: "", verificationDesc: "",
        verificationCards: [{ icon: '', title: '', subtitle: '' }], testimonialTitle: "", testimonialDesc: "",
        registrationTitle: "", facultyTitle: "", facultyDesc: ""
    });



    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = "/api/home";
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
            const URL = "/api/home";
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
                    <div className="bg-white rounded-lg shadow p-5! sm:p-8 space-y-8">

                        {/* About */}
                        <Section title="About Section">
                            <Field label="About Title" value={form.aboutTitle} onChange={set("aboutTitle")} />
                            <Field label="About Description" textarea value={form.aboutDesc} onChange={set("aboutDesc")} />
                            <Field label="About Image URL" value={form.aboutImg} onChange={set("aboutImg")} />
                        </Section>

                        {/* Open Admission */}
                        <Section title="Admission Board">
                            <Field label="Admission Title"
                                value={form.openAdmissionTitle}
                                onChange={set("openAdmissionTitle")}
                            />
                            <Field label="Admission Subtitle"
                                value={form.openAdmissionSubtitle}
                                onChange={set("openAdmissionSubtitle")}
                            />
                            <Field label="Admission Description"
                                value={form.openAdmissionDesc}
                                onChange={set("openAdmissionDesc")}
                                textarea={true}
                            />
                        </Section>

                        {/* Top Categories */}
                        <Section title="Top Categories">
                            <Field label="Top Category Title"
                                value={form.topCategoryTitle}
                                onChange={set("topCategoryTitle")}
                            />
                            <Field label="Top Category Subtitle"
                                value={form.topCategorySubtitle}
                                onChange={set("topCategorySubtitle")}
                            />
                        </Section>

                        {/*Practical & Training */}
                        <Section title="Practical & Training">
                            <Field label="Training Title"
                                value={form.trainingTitle}
                                onChange={set("trainingTitle")}
                            />
                            <Field label="Training Description"
                                value={form.trainingDesc}
                                onChange={set("trainingDesc")}
                                textarea={true}
                            />
                            <div className="space-y-3 mt-4">
                                {form.trainingCards.map((item, i) => (
                                    <div key={i} className="bg-[#faf8f4] border border-slate-200 rounded-lg p-4 relative">
                                        <button
                                            type="button"
                                            onClick={() => removeRow("trainingCards", i)}
                                            className="absolute top-3 right-3 text-slate-400 hover:text-red-500"
                                        >
                                            <FaTrash size={14} />
                                        </button>
                                        <div className="grid sm:grid-cols-2 gap-3">
                                            <Field label="Title" value={item.title} onChange={setArr("trainingCards", i, "title")} />
                                            <Field label="Image" value={item.img} onChange={setArr("trainingCards", i, "img")} />
                                        </div>
                                        <Field label="Description"
                                            value={item.desc}
                                            onChange={setArr("trainingCards", i, "desc")}
                                            textarea
                                            className="mt-3"
                                        />
                                    </div>
                                ))}
                            </div>
                            <AddButton
                                onClick={() => addRow("trainingCards", { title: "", img: "", desc: "" })}
                                label="Add Item"
                            />
                        </Section>

                        {/* Excellence & Verification  */}
                        <Section title="Excellence & Verification">
                            <Field label="Verification Title"
                                value={form.verificationTitle}
                                onChange={set("verificationTitle")}
                            />
                            <Field label="Verification Description"
                                value={form.verificationDesc}
                                onChange={set("verificationDesc")}
                                textarea={true}
                            />
                            <div className="space-y-3 mt-4">
                                {form.verificationCards.map((item, i) => (
                                    <div key={i} className="bg-[#faf8f4] border border-slate-200 rounded-lg p-4 relative">
                                        <button
                                            type="button"
                                            onClick={() => removeRow("verificationCards", i)}
                                            className="absolute top-3 right-3 text-slate-400 hover:text-red-500"
                                        >
                                            <FaTrash size={14} />
                                        </button>
                                        <div className="grid sm:grid-cols-3 gap-3">
                                            <Field label="Title"
                                                value={item.title}
                                                onChange={setArr("verificationCards", i, "title")}
                                            />
                                            <Field label="Subtitle"
                                                value={item.img}
                                                onChange={setArr("verificationCards", i, "subtitle")}
                                            />
                                            <Field label="Icon"
                                                value={item.icon}
                                                onChange={setArr("verificationCards", i, "icon")}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <AddButton
                                onClick={() => addRow("verificationCards", { title: "", subtitle: "", icon: "" })}
                                label="Add Item"
                            />
                        </Section>

                        {/* Management & Faculty */}
                        <Section title="Management & Faculty">
                            <Field label="Management Title"
                                value={form.facultyTitle}
                                onChange={set("facultyTitle")}
                            />
                            <Field label="Managment Description"
                                value={form.facultyDesc}
                                onChange={set("facultyDesc")}
                                textarea
                            />
                        </Section>

                        {/* Testimonials */}
                        <Section title="Testimonials">
                            <Field label="Testimonials Title"
                                value={form.testimonialTitle}
                                onChange={set("testimonialTitle")}
                            />
                            <Field label="Testimonials Description"
                                value={form.testimonialDesc}
                                onChange={set("testimonialDesc")}
                                textarea
                            />
                        </Section>  

                        {/* Accreditations & Registrations */}
                        <Section title="Accreditations & Registrations">
                            <Field label="Accreditations & Registrations Title"
                                value={form.registrationTitle}
                                onChange={set("registrationTitle")}
                            />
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
