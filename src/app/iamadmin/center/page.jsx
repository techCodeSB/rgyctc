"use client";
import DataTable from "@/components/iamadmin/DataTable";
import Header from "@/components/iamadmin/Header";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";



export default function Center() {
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
        { name: "Center Id", selector: (row) => row.centerId, sortable: true, sortField: "centerId" },
        { name: "Password", selector: (row) => row.password, sortField: "password" },
        { name: "Center Name", selector: (row) => row.centerName, sortField: "centerName" },
        { name: "Director Name", selector: (row) => row.directorName, sortField: "directorName" },
        { name: "Phone", selector: (row) => row.phone, sortField: "phone" },
        { name: "Email", selector: (row) => row.email, sortField: "email" },
        { name: "State", selector: (row) => row.state, sortField: "state" },
        { name: "City", selector: (row) => row.city,  sortField: "city" },
        {
            name: "Status", cell: (row) => (
                <div className={`badge ${row.status ? "blue-badge" : "red-badge"}`}>
                    {row.status === true ? "Active" : "Inactive"}
                </div>
            ),
            sortable: true, sortField: "status"
        },
        {
            name: "Actions",
            cell: (row) => (
                <div className="flex gap-4">
                    <button
                        onClick={() => router.push(`/iamadmin/center/edit/${row._id}`)}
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
            const URL = `/api/center/${id}`;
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
                const URL = `/api/center?page=${page}&limit=${limit}`;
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
                            add="/iamadmin/center/add"
                            title={"Center"}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}

