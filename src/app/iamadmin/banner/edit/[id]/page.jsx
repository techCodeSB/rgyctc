"use client";
import Field from "@/components/iamadmin/Field";
import Header from "@/components/iamadmin/Header";
import Section from "@/components/iamadmin/Section";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaPlus, FaSave, FaTrash } from "react-icons/fa";



export default function BannerEdit() {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [form, setForm] = useState({
        page: "", bannerTitle: "", bannerSubtitle: "", bannerImg: [""], courseCategory: ""
    });
    const pages = ["Home", "About", "Contact", "Gallery", "Course",
        "Center", "Student", "Bank Account", "New Center", "Center Franchise",
        "Faculty", "Course"
    ]
    const [courseCategories, setCourseCategories] = useState([]);
    const [categoryLoading, setCategoryLoading] = useState(false);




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

    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });


    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = `/api/banner/${id}`;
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
            const URL = `/api/banner/${id}`;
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
                    <div className="bg-white rounded-lg shadow p-5! sm:p-8 space-y-8">
                        <Section title="Edit Banner">
                            <div className="w-full flex items-center flex-col md:flex-row gap-4">
                                <select
                                    onChange={set("page")}
                                    value={form.page}
                                    className="w-full focus:border-violet-700 rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none resize-none"
                                >
                                    <option value={""} >Select Page</option>
                                    {
                                        pages.map((p, _) => {
                                            return <option value={p} key={p}>{p}</option>
                                        })
                                    }
                                </select>
                                {
                                    form.page === "Course" && (
                                        <select
                                            onChange={set("courseCategory")}
                                            value={form.courseCategory}
                                            className="w-full focus:border-violet-700 rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none resize-none"
                                        >
                                            <option value={""} >{categoryLoading ? "Loading..." : "Select Category"}</option>
                                            {
                                                courseCategories.map((c, _) => {
                                                    return <option value={c._id} key={c._id}>{c.categoryName}</option>
                                                })
                                            }
                                        </select>
                                    )
                                }
                            </div>
                            {
                                form.page !== "Home" && (
                                    <div className="w-full flex items-center flex-col md:flex-row gap-4">
                                        <Field label="Banner Title *" className="w-full" value={form.bannerTitle} onChange={set("bannerTitle")} />
                                        <Field label="Banner Subtitle *" className="w-full" value={form.bannerSubtitle} onChange={set("bannerSubtitle")} />
                                    </div>
                                )
                            }
                            {
                                form.bannerImg.map((b, i) => {
                                    return (
                                        <div className="w-full flex items-center gap-4">
                                            <Field
                                                key={i}
                                                label="Banner Image *"
                                                value={b}
                                                onChange={(e) => {
                                                    let img = [...form.bannerImg];
                                                    img[i] = e.target.value;
                                                    setForm(pv => {
                                                        return (
                                                            { ...pv, bannerImg: img }
                                                        )
                                                    })
                                                }}
                                                className="w-full"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    let img = [...form.bannerImg];
                                                    img = img.filter((_, index) => index !== i);
                                                    setForm(pv => {
                                                        return (
                                                            { ...pv, bannerImg: img }
                                                        )
                                                    })
                                                }}
                                                className=" text-slate-400 hover:text-red-500 flex items-center justify-center cursor-pointer mt-5"
                                            >
                                                <FaTrash size={14} />
                                            </button>
                                        </div>
                                    )
                                })
                            }
                            <div className="w-full flex justify-end">
                                <button
                                    className="mt-3 flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-800 cursor-pointer"
                                    onClick={() => {
                                        setForm({
                                            ...form, bannerImg: [...form.bannerImg, ""]
                                        })
                                    }}
                                >
                                    <FaPlus size={13} /> Add Banner Image
                                </button>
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

