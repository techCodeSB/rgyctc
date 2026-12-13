"use client";
import Field from "@/components/iamadmin/Field";
import Header from "@/components/iamadmin/Header";
import Section from "@/components/iamadmin/Section";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaSave } from "react-icons/fa";

export default function StudentEdit() {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const [form, setForm] = useState({
        centerId: "", courseCategoryId: "", courseId: "", studentName: "",
        dateOfBirth: "", gender: "", fatherOrGurdianName: "", motherName: "",
        husbandName: "", session: "", address: "", phone: "", profileImg: "",
        addmissionDate: "", status: true, adharNumber: ""
    });

    const [centers, setCenters] = useState([]);
    const [categories, setCategories] = useState([]);
    const [courses, setCourses] = useState([]);
    const [imgPreview, setImgPreview] = useState("");

    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    // Get Student Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = `/api/student/${id}`;
                const req = await fetch(URL);
                const res = await req.json();
                if (req.status !== 200) {
                    return toast(res.err || "error", "error");
                }
                setForm(res.data);
                setImgPreview(res.data.profileImg || "");
            } catch (err) {
                return toast("Something went wrong", "error");
            } finally {
                setLoading(false);
            }
        })();
    }, [id]);

    // Get Centers, Categories
    useEffect(() => {
        (async () => {
            try {
                const [cRes, catRes] = await Promise.all([
                    fetch("/api/center").then(r => r.json()),
                    fetch("/api/course-category").then(r => r.json()),
                ]);
                setCenters(cRes.data || []);
                setCategories(catRes.data || []);
            } catch (err) {
                toast("Something went wrong loading options", "error");
            }
        })();
    }, []);

    // Get Course by Course Category
    useEffect(() => {
        if (!form.courseCategoryId) return;
        (async () => {
            try {
                const courseRes = await fetch(`/api/course?category=${form.courseCategoryId}&limit=500000`).then(r => r.json());
                setCourses(courseRes.data || []);
            } catch (err) {
                toast("Something went wrong loading options", "error");
            }
        })();
    }, [form.courseCategoryId]);

    const handleImage = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            setForm({ ...form, profileImg: reader.result });
            setImgPreview(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = async () => {
        try {
            setLoading(true);
            const req = await fetch(`/api/student/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });
            const res = await req.json();
            if (req.status !== 200) {
                return toast(res.err || "error", "error");
            }

            return toast(res.msg || "Updated successfully", "success");
        } catch (err) {
            return toast("Something went wrong", "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-4">
                    <div className="bg-white rounded-lg shadow p-6 sm:p-8 space-y-8">
                        <Section title="Edit Student">

                            <div className="w-full flex flex-col md:flex-row gap-4">
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Center *</label>
                                    <select value={form.centerId} onChange={set("centerId")}
                                        className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700">
                                        <option value="">Select</option>
                                        {centers.map(c => <option key={c._id} value={c._id}>{c.centerName}</option>)}
                                    </select>
                                </div>
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Course Category *</label>
                                    <select value={form.courseCategoryId} onChange={set("courseCategoryId")}
                                        className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700">
                                        <option value="">Select</option>
                                        {categories.map(c => <option key={c._id} value={c._id}>{c.categoryName}</option>)}
                                    </select>
                                </div>
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Course *</label>
                                    <select value={form.courseId} onChange={set("courseId")}
                                        className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700">
                                        <option value="">Select</option>
                                        {courses.map(c => <option key={c._id} value={c._id}>{c.courseName}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="w-full flex flex-col md:flex-row gap-4 mt-2">
                                <Field label="Student Name *" value={form.studentName} onChange={set("studentName")} className="w-full" />
                                <Field label="Date of Birth *" type="date" value={form.dateOfBirth?.slice(0, 10)} onChange={set("dateOfBirth")} className="w-full" />
                                <Field label="Aadhar Number *" value={form.adharNumber} onChange={set("adharNumber")} className="w-full" />
                            </div>

                            <div className="w-full flex flex-col md:flex-row gap-4 mt-2">
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Gender *</label>
                                    <select value={form.gender} onChange={set("gender")}
                                        className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700">
                                        <option value="">Select</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <Field label="Father / Guardian Name *" value={form.fatherOrGurdianName} onChange={set("fatherOrGurdianName")} className="w-full" />
                                <Field label="Mother Name" value={form.motherName} onChange={set("motherName")} className="w-full" />
                            </div>

                            <div className="w-full flex flex-col md:flex-row gap-4 mt-2">
                                <Field label="Husband Name" value={form.husbandName} onChange={set("husbandName")} className="w-full" />
                                <Field label="Session *" value={form.session} onChange={set("session")} className="w-full" />
                                <Field label="Phone *" value={form.phone} onChange={set("phone")} className="w-full" />
                            </div>

                            <div className="w-full flex flex-col md:flex-row gap-4 mt-2">
                                <Field label="Address *" value={form.address} onChange={set("address")} className="w-full" />
                                <Field label="Admission Date *" type="date" value={form.addmissionDate?.slice(0, 10)} onChange={set("addmissionDate")} className="w-full" />
                            </div>

                            <div className="w-full flex flex-col md:flex-row gap-4 items-start mt-2">
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Profile Photo</label>
                                    <input type="file" accept="image/*" onChange={handleImage}
                                        className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none" />
                                    {imgPreview && <img src={imgPreview} alt="preview" className="mt-2 h-20 w-20 object-cover rounded" />}
                                </div>
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-slate-500 mb-1">Status *</label>
                                    <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value === "true" })}
                                        className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700">
                                        <option value={true}>Active</option>
                                        <option value={false}>In active</option>
                                    </select>
                                </div>
                            </div>
                        </Section>

                        <div className="flex justify-end pt-2">
                            <button onClick={handleSubmit}
                                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-lg shadow transition">
                                <FaSave size={14} /> {loading ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}