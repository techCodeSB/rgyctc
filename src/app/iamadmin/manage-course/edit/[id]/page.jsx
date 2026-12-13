"use client";
import Field from "@/components/iamadmin/Field";
import Header from "@/components/iamadmin/Header";
import Section from "@/components/iamadmin/Section";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaSave } from "react-icons/fa";
import { Editor } from '@tinymce/tinymce-react';





export default function CourseEdit() {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const [form, setForm] = useState({
        courseName: "", category: "", eligiblity: "", duration: "",
        details: "", status: true, courseImg: '', semOneSubject: "", semTwoSubject: ""
    });
    const [courseCategories, setCourseCategories] = useState([]);
    const [categoryLoading, setCategoryLoading] = useState(false);

    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });



    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = `/api/course/${id}`;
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


    // Get Course Categories;
    useEffect(() => {
        (async () => {
            try {
                setCategoryLoading(true)
                const URL = `/api/course-category`;
                const req = await fetch(URL);
                const res = await req.json();
                if (req.status !== 200) {
                    return toast(res.err || "error", "error");
                }

                setCourseCategories(res.data);

            } catch (err) {
                return toast("Something went wrong", "error")
            } finally {
                setCategoryLoading(false)
            }
        })()
    }, [])


    const handleSubmit = async () => {
        try {
            setLoading(true);
            const URL = `/api/course/${id}`;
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
                        <Section title="Add Course">
                            <div className="w-full flex flex-col md:flex-row gap-4">
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Course Category *</label>
                                    <select
                                        onChange={(e) => {
                                            setForm({
                                                ...form,
                                                category: e.target.value
                                            })
                                        }}
                                        value={form.category}
                                        className="w-full focus:border-violet-700 rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none">
                                        <option value={""}>{categoryLoading ? "Loading..." : "Select"} </option>
                                        {
                                            courseCategories.map((c, _) => {
                                                return (
                                                    <option key={c._id} value={c._id}>{c.categoryName}</option>
                                                )
                                            })
                                        }
                                    </select>
                                </div>
                                <Field label="Course Name *"
                                    value={form.courseName} onChange={set("courseName")}
                                    className="w-full"
                                />
                                <Field label="Course Image URL"
                                    value={form.courseImg} onChange={set("courseImg")}
                                    className="w-full"
                                />
                            </div>

                            <div className="w-full flex flex-col md:flex-row gap-4 mt-1">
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
                                <Field label="Duration *"
                                    value={form.duration} onChange={set("duration")}
                                    className="w-full"
                                />
                                <Field label="Eligibility *"
                                    value={form.eligiblity} onChange={set("eligiblity")}
                                    className="w-full"
                                />
                            </div>
                            <div className="w-full flex flex-col mt-2!">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Semester 1 Subject *</label>
                                <div className="w-full block">
                                    <Editor
                                        value={form.semOneSubject}
                                        apiKey="ssernn492x5cfspjgpyrm6xkcp6yna5j2nw207kiii561pz3"
                                        init={{
                                            height: 250,
                                            menubar: true,
                                            plugins: ['advlist', 'autolink', 'lists', 'link', 'image', 'charmap',
                                                'preview', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                                                'insertdatetime', 'media', 'table', 'wordcount'
                                            ],
                                            toolbar:
                                                'undo redo | blocks | ' +
                                                'bold italic underline | ' +
                                                'alignleft aligncenter alignright | ' +
                                                'bullist numlist | ' +
                                                'link image table | code'
                                        }}
                                        onEditorChange={(content) => {
                                            setForm({ ...form, semOneSubject: content })
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="w-full flex flex-col mt-2!">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Semester 2 Subject *</label>
                                <div className="w-full block">
                                    <Editor
                                        value={form.semTwoSubject}
                                        apiKey="ssernn492x5cfspjgpyrm6xkcp6yna5j2nw207kiii561pz3"
                                        init={{
                                            height: 250,
                                            menubar: true,
                                            plugins: ['advlist', 'autolink', 'lists', 'link', 'image', 'charmap',
                                                'preview', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                                                'insertdatetime', 'media', 'table', 'wordcount'
                                            ],
                                            toolbar:
                                                'undo redo | blocks | ' +
                                                'bold italic underline | ' +
                                                'alignleft aligncenter alignright | ' +
                                                'bullist numlist | ' +
                                                'link image table | code'
                                        }}
                                        onEditorChange={(content) => {
                                            setForm({ ...form, semTwoSubject: content })
                                        }}
                                    />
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

