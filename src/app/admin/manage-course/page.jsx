"use client";
import DataTable from "@/components/admin/DataTable";
import Header from "@/components/admin/Header";
import Sidebar from "@/components/admin/Sidebar";
import { useToast } from "@/components/toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";



export default function ManageCourse() {
    const router = useRouter()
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
        { name: "Course Name", selector: (row) => row.courseName, sortable: true, sortField: "courseName" },
        {
            name: "Course Image",
            cell: (row) => (
                <img src={row.courseImg} className="h-10 w-10 border border-gray-300 rounded-full my-1" />
            ),
        },
        { name: "Category", selector: (row) => row.category.categoryName, sortable: true, sortField: "courseCategory" },
        { name: "Duration", selector: (row) => row.duration, sortable: true, sortField: "duration" },
        { name: "Eligiblity", selector: (row) => row.eligiblity },
        {
            name: "Status", cell: (row) => (
                <div className={`badge ${row.status ? "blue-badge" : "red-badge"}`}>
                    {row.status === true ? "Active" : "Inactive"}
                </div>
            ),
            sortable: true, sortField: "status",
            width:'90px'
        },
        {
            name: "Actions",
            cell: (row) => (
                <div className="flex gap-4">
                    <button
                        onClick={() => router.push(`/admin/manage-course/edit/${row._id}`)}
                        className="cursor-pointer text-blue-600 hover:text-blue-800"
                    >
                        <FiEdit2 size={16} />
                    </button>
                    <button
                        onClick={() => handleDelete(row._id)}
                        className="cursor-pointer text-red-600 hover:text-red-800"
                    >
                        <FiTrash2 size={16} />
                    </button>
                </div>
            ),
            ignoreRowClick: true,
            button: true,
        },
    ];


    const handleDelete = async (id) => {
        const permision = confirm("Are You Sure");
        if (!permision) return;

        try {
            setLoading(true);
            const URL = `/api/course/${id}`;
            const req = await fetch(URL, {
                method: 'DELETE'
            });
            const res = await req.json();
            if (req.status !== 200) {
                return toast(res.err || "error", "error");
            }

            window.location.reload()

        } catch (err) {
            return toast("Something went wrong", "error")
        } finally {
            setLoading(false)
        }
    }


    // Get Data
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const URL = `/api/course?page=${page}&limit=${limit}`;
                const req = await fetch(URL);
                const res = await req.json();
                if (req.status !== 200) {
                    return toast(res.err || "error", "error");
                }

                setData(res.data)
                console.log(res.data)
                setTotalData(res.total);
                setPage(res.page);
                setLimit(res.limit);

            } catch (err) {
                return toast("Something went wrong", "error")
            } finally {
                setLoading(false)
            }
        })()
    }, [page, limit])



    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-4">
                    <div className="bg-white rounded-lg shadow p-6 sm:p-8 space-y-8">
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
                            add="/admin/manage-course/add"
                            title={"Course"}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}

