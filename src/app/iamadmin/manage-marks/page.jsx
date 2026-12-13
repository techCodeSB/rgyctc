"use client";
import DataTable from "@/components/iamadmin/DataTable";
import Header from "@/components/iamadmin/Header";
import Sidebar from "@/components/iamadmin/Sidebar";
import { useToast } from "@/components/toast";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaCheck } from "react-icons/fa";



export default function ManageMarks() {
    const router = useRouter()
    const [loading, setLoading] = useState(true);
    const toast = useToast();
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [totalData, setTotalData] = useState(null);
    const [sortField, setSortField] = useState(null);
    const [data, setData] = useState([]);
    const columns = [
        { name: "Reg. No.", selector: (row) => row.studentId.registrationId, width: "200px" },
        { name: "Student Name", selector: (row) => row.studentId.studentName },
        { name: "Center Name", selector: (row) => row.centerId.centerName },
        { name: "Course", selector: (row) => row.studentId.courseId.courseName },
        { name: "1st Sem Theory", selector: (row) => row.semOneTheoryMarks, width: "120px"  },
        { name: "1st Sem Practical", selector: (row) => row.semOnePracticalMraks, width: "120px"  },
        { name: "Last Sem Theory", selector: (row) => row.semTwoTheoryMarks, width: "130px"  },
        { name: "Last Sem Practical", selector: (row) => row.semTwoPracticalMarks, width: "130px" },
        { name: "Grade", selector: (row) => row.grade, width: "70px" },
        { name: "Performance", selector: (row) => row.performance, width: "100px" },
        {
            name: "Actions",
            cell: (row) => (
                <div className="flex gap-4">
                    <button
                        onClick={() => handleApprove(row._id)}
                        className="cursor-pointer text-white w-5 h-5 rounded-full grid place-items-center bg-blue-600 hover:bg-blue-800"
                    >
                        <FaCheck size={11}/>
                    </button>
                </div>
            ),
            ignoreRowClick: true,
            button: true,
        },
    ];


    const handleApprove = async (id) => {
        const permision = confirm("Are You Sure");
        if (!permision) return;

        try {
            setLoading(true);
            const URL = `/api/exam-marks/`;
            const req = await fetch(URL, {
                method: 'POST',
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify({certificateId: id})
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
    const getData = async () => {
        try {
            setLoading(true);
            const URL = `/api/exam-marks?page=${page}&limit=${limit}`;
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
        getData();
    }, [page, limit])


    return (
        <div className="h-screen overflow-hidden bg-[#efe9df] flex">
            <Sidebar />

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-4">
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
                            onSort={(column, _) => {
                                setSortField(column.sortField ?? column.selector);
                            }}
                            title={"Manage Exam Marks"}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}
