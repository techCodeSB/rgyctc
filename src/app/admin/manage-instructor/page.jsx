"use client";
import DataTable from "@/components/admin/DataTable";
import Field from "@/components/admin/Field";
import Header from "@/components/admin/Header";
import Section from "@/components/admin/Section";
import Sidebar from "@/components/admin/Sidebar";
import { useToast } from "@/components/toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaSave } from "react-icons/fa";
import { FiEdit2, FiTrash2 } from "react-icons/fi";



export default function Instructor() {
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
        { name: "Name", selector: (row) => row.name, sortable: true, sortField: "name" },
        { name: "Designation", selector: (row) => row.designation, sortable: true, sortField: "designation" },
        { name: "Description", selector: (row) => row.description, sortable: true, sortField: "description" },
        { name: "Featured", selector: (row) => row.isFeatured, sortable: true, sortField: "isFeatured" },
        {
            name: "Created At",
            selector: (row) => row.createdAt,
            sortable: true,
            sortField: "createdAt",
            format: (row) => new Date(row.createdAt).toLocaleDateString(),
        },
        {
            name: "Actions",
            cell: (row) => (
                <div className="flex gap-4">
                    <button
                        onClick={() => router.push(`/admin/manage-instructor/edit/${row._id}`)}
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
            const URL = `/api/instructors/${id}`;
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
                const URL = `/api/instructors?page=${page}&limit=${limit}`;
                const req = await fetch(URL);
                const res = await req.json();
                if (req.status !== 200) {
                    return toast(res.err || "error", "error");
                }
                setData(res.data)
                setTotalData(res.total);
                setPage(res.page);
                setLimit(res.limit);

                console.log(res.limit)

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
                            onLimitChange={(newLimit) => { setLimit(newLimit); setPage(1)}}
                            onSort={(column, direction) => {
                                setSortField(column.sortField ?? column.selector);
                                setSortDirection(direction);
                            }}
                            add="/admin/manage-instructor/add"
                            title={"Instructors"}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}

