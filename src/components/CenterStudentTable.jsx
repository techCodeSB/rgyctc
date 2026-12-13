"use client";
import DataTable from "@/components/iamadmin/DataTable";
import { useToast } from "@/components/toast";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { RiFilter3Fill, RiResetLeftFill } from "react-icons/ri";



export default function CenterStudentTable({centerId}) {
    const [loading, setLoading] = useState(true);
    const toast = useToast();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [totalData, setTotalData] = useState(null);
    const [sortField, setSortField] = useState(null);
    const [sortDirection, setSortDirection] = useState("asc");
    const [data, setData] = useState([]);
    const columns = [
        { name: "Reg. No.", selector: (row) => row.registrationId, width: "200px" },
        {
            name: "Student Image",
            cell: (row) => (
                <img src={row.profileImg} className="h-11 w-10 border border-gray-300 rounded my-1" />
            ),
            width: '80px'
        },
        { name: "Student Name", selector: (row) => row.studentName },
        { name: "Center Name", selector: (row) => row.centerId.centerName },
        { name: "Course", selector: (row) => row.courseId.courseName },
        { name: "Phone", selector: (row) => row.phone, width: "120px" },
    ];
    const [centers, setCenters] = useState([]);
    const [categories, setCategories] = useState([]);
    const filerFields = { keyword: '', center: '', courseCategory: '', fromDate: '', toDate: '', status: '' }// SST(Single source of truth)
    const [filter, setFilter] = useState(filerFields);




    // Get Centers, Categories
    useEffect(() => {
        (async () => {
            try {
                const [cRes, catRes] = await Promise.all([
                    fetch("/api/center?limit=500000").then(r => r.json()),
                    fetch("/api/course-category").then(r => r.json()),
                ]);
                setCenters(cRes.data || []);
                setCategories(catRes.data || []);
            } catch (err) {
                toast("Something went wrong loading options", "error");
            }
        })();
    }, []);


    // Get Data
    const getData = async (filter) => {
        try {
            setLoading(true);
            const urlFilter = `page=${page}&limit=${limit}&center=${centerId}&courseCat=${filter.courseCategory}&fromDate=${filter.fromDate}&toDate=${filter.toDate}&keyword=${filter.keyword}`;
            const URL = `/api/student?${urlFilter}`;
            const req = await fetch(URL);
            const res = await req.json();
            if (req.status !== 200) {
                return toast(res.err || "error", "error");
            }

            setData(res.data)
            setTotalData(res.total);
            setPage(res.page);
            setLimit(res.limit);

        } catch (err) {
            return toast("Something went wrong", "error")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getData(filerFields);
    }, [page, limit])


    const resetFiler = () => {
        setFilter(filerFields)
        getData(filerFields);
    }


    return (
        <>
            <div className="bg-white rounded-lg shadow p-6 sm:p-6 mb-4">
                <h1 className="text-black text-md uppercase mb-3">
                    <RiFilter3Fill className="inline" size={25} /> Filter Student
                </h1>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
                    <div>
                        <p className="text-black text-sm mb-1">Keywords</p>
                        <input type="text"
                            placeholder="Search by Name, Adhar No. or Phone"
                            className=" w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700"
                            onChange={(e) => {
                                setFilter({ ...filter, keyword: e.target.value })
                            }}
                            value={filter.keyword}
                        />
                    </div>
                    <div>
                        <p className="text-black text-sm mb-1">Course Category</p>
                        <select
                            className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700"
                            onChange={(e) => {
                                setFilter({ ...filter, courseCategory: e.target.value })
                            }}
                            value={filter.courseCategory}
                        >
                            <option value="">Select</option>
                            {categories.map(c => <option key={c._id} value={c._id}>{c.categoryName}</option>)}
                        </select>
                    </div>

                    <div>
                        <p className="text-black text-sm mb-1">From Admission Date</p>
                        <input type="date"
                            className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700"
                            onChange={(e) => {
                                setFilter({ ...filter, fromDate: e.target.value })
                            }}
                            value={filter.fromDate}
                        />
                    </div>

                    <div>
                        <p className="text-black text-sm mb-1">To Admission Date</p>
                        <input type="date" placeholder="Keywords"
                            className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700"
                            onChange={(e) => {
                                setFilter({ ...filter, toDate: e.target.value })
                            }}
                            value={filter.toDate}
                        />
                    </div>
                </div>

                <div className="w-full flex justify-end mt-3 text-sm gap-3">
                    <button
                        onClick={() => getData(filter)}
                        className="bg-blue-950 hover:bg-blue-900 cursor-pointer px-3 py-1.5 rounded flex items-center gap-1">
                        <FiSearch className="inline" />
                        Search
                    </button>
                    <button
                        onClick={resetFiler}
                        className="bg-blue-400 hover:bg-blue-500 cursor-pointer px-3 py-1.5 rounded flex items-center gap-1">
                        <RiResetLeftFill className="inline" />
                        Reset
                    </button>
                </div>
            </div>


            <div className="bg-white rounded-lg shadow p-6 sm:p-6 space-y-8">
                <DataTable
                    columns={columns}
                    data={data}
                    totalRows={totalData}
                    page={page}
                    limit={limit}
                    loading={loading}
                    onPageChange={setPage}
                    onLimitChange={(newLimit) => { setLimit(newLimit); setPage(1) }}
                    onSort={(column, direction) => {
                        setSortField(column.sortField ?? column.selector);
                        setSortDirection(direction);
                    }}
                    add="/my-center/new-admission"
                    title={"Student Managment"}
                    addButtonText="New Admission"
                />
            </div>
        </>
    );
}

