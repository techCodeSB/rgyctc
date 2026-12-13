"use client";
import DataTable from "@/components/iamadmin/DataTable";
import Header from "@/components/iamadmin/Header";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";
import { MdCancel } from "react-icons/md";
import { RiFilter3Fill, RiResetLeftFill } from "react-icons/ri";
import { FiSearch } from "react-icons/fi";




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
        { name: "Center Name", selector: (row) => row.centerId.centerName, width: '350px' },
        { name: "Bank Name", selector: (row) => row.bankName, width: "250px" },
        { name: "Transfer type", selector: (row) => row.transferType, width: "130px" },
        { name: "Amount", selector: (row) => row.amount, width: '130px' },
        { name: "Deposit Date", selector: (row) => row.depositDate.split("T")[0], sortField: "depositDate", width: "130px" },
        {
            name: "Receipt Image",
            cell: (row) => (
                <a href={row.receiptImg} download>
                    <img src={row.receiptImg} className="h-11 w-10 border border-gray-300 rounded my-1 mx-auto" />
                </a>
            ),
            width: '130px'
        },
        {
            name: "Actions",
            cell: (row) => (
                row.requestStatus === "pending" ?
                    <div className="flex gap-4">
                        <button
                            title="Reject"
                            onClick={() => handlePayment(row.centerId, row._id, '0')}
                            className="cursor-pointer text-red-500 hover:text-red-700"
                        >
                            <MdCancel size={25} />
                        </button>
                        <button
                            title="Approve"
                            onClick={() => handlePayment(row.centerId, row._id, '1')}
                            className="cursor-pointer text-green-600 hover:text-green-800"
                        >
                            <FaCheckCircle size={21} />
                        </button>
                    </div> :
                    <div className={`badge mx-auto ${row.requestStatus === 'pending' ? "yellow-badge" : row.requestStatus === 'approve' ? 'blue-badge' : 'red-badge'}`}>
                        {row.requestStatus}
                    </div>
            ),
            ignoreRowClick: true,
            button: true,
        },
    ];
    const [centers, setCenters] = useState([]);
    const filerFields = { depositDate: '', center: '', status: '' }// SST(Single source of truth)
    const [filter, setFilter] = useState(filerFields);


    // Get Centers
    useEffect(() => {
        (async () => {
            try {
                const [cRes] = await Promise.all([
                    fetch("/api/center?limit=500000").then(r => r.json())
                ]);
                setCenters(cRes.data || []);
            } catch (err) {
                toast("Something went wrong loading options", "error");
            }
        })();
    }, []);

    const handlePayment = async (centerId, paymentId, status) => {
        const permision = confirm("Are You Sure");
        if (!permision) return;

        try {
            setLoading(true);
            const URL = `/api/my-center/payments`;
            const req = await fetch(URL, {
                method: 'PATCH',
                "Content-Type": 'application/json',
                body: JSON.stringify({
                    centerId, paymentId, status
                })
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
    const getData = async (filter) => {
        try {
            setLoading(true);
            const URL = `/api/my-center/payments?page=${page}&limit=${limit}&centerId=${filter.center}&depositDate=${filter.depositDate}&status=${filter.status}`;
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
            console.log(err)
            return toast("Something went wrong", "error")
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        getData(filter)
    }, [page, limit])


    const resetFiler = () => {
        setFilter(filerFields)
        getData(filerFields);
    }

    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-4">
                    <div className="bg-white rounded-lg shadow p-6 sm:p-6 mb-4">
                        <h1 className="text-black text-md uppercase mb-3">
                            <RiFilter3Fill className="inline" size={25} /> Filter Payment Request
                        </h1>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
                            <div>
                                <p className="text-black text-sm mb-1">Center</p>
                                <select
                                    className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700"
                                    onChange={(e) => {
                                        setFilter({ ...filter, center: e.target.value })
                                    }}
                                    value={filter.center}
                                >
                                    <option value="">Select</option>
                                    {centers.map(c => <option key={c._id} value={c._id}>{c.centerName}</option>)}
                                </select>
                            </div>

                            <div>
                                <p className="text-black text-sm mb-1">Deposit Date</p>
                                <input type="date"
                                    className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700"
                                    onChange={(e) => {
                                        setFilter({ ...filter, depositDate: e.target.value })
                                    }}
                                    value={filter.depositDate}
                                />
                            </div>
                            <div>
                                <p className="text-black text-sm mb-1">Status</p>
                                <select
                                    className="w-full rounded border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-700"
                                    onChange={(e) => {
                                        setFilter({ ...filter, status: e.target.value })
                                    }}
                                    value={filter.status}
                                >
                                    <option value="">Select</option>
                                    <option value="pending">Pending</option>
                                    <option value="approve">Approve</option>
                                    <option value="reject">Reject</option>
                                </select>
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
                            title={"Center Payment Request"}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}

