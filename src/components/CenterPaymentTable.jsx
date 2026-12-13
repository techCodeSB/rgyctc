"use client";
import DataTable from "@/components/iamadmin/DataTable";
import { useEffect, useState } from "react";
import { useToast } from "./toast";



export default function CenterPaymentTable({ centerId }) {
    const toast = useToast();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [totalData, setTotalData] = useState(null);
    const columns = [
        { name: "Bank Name", selector: (row) => row.bankName },
        { name: "Transfer type", selector: (row) => row.transferType, width: "130px" },
        { name: "Amount", selector: (row) => row.amount, width: '130px' },
        { name: "Deposit Date", selector: (row) => row.depositDate, sortField: "depositDate", width: "250px" },
        {
            name: "Status", cell: (row) => (
                <div className={`badge mx-auto ${row.requestStatus === 'pending' ? "yellow-badge" : row.requestStatus === 'approve' ? 'blue-badge' : 'red-badge'}`}>
                    {row.requestStatus}
                </div>
            ),
            sortable: true, sortField: "status",
            width: "130px"
        },
        {
            name: "Receipt Image",
            cell: (row) => (
                <img src={row.receiptImg} className="h-11 w-10 border border-gray-300 rounded my-1 mx-auto" />
            ),
            width: '130px'
        }
    ];


    // Get Data
    const getData = async (filter) => {
        try {
            setLoading(true);
            const URL = `/api/my-center/payments?page=${page}&limit=${limit}&centerId=${centerId}`;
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
        getData();
    }, [page, limit])


    return (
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
            title={"Payments"}
            add={"/my-center/payment-request"}
            addButtonText="Payment Request"
        />
    );
}

