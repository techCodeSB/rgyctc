"use client";
import { useRouter } from "next/navigation";
import DataTable from "react-data-table-component";
import { FiDownload } from "react-icons/fi";
import { MdAddTask } from "react-icons/md";
import { CgAdd } from "react-icons/cg";


import * as XLSX from "xlsx";

export default function MyDataTable({
    columns,          // [{ name, selector: row => row.key, sortable }]
    data,
    fileName = "export",
    add,
    addButtonText = "Add New",
    totalRows,
    page,
    limit,
    onPageChange,
    onLimitChange,
    onSort,           // (column, sortDirection) => void
    loading = false,
    title
}) {
    const router = useRouter();

    const exportExcel = () => {
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
        XLSX.writeFile(wb, `${fileName}.xlsx`);
    };

    return (
        <div className="w-full">
            <div className="w-full flex justify-between items-center mb-3 border-b pb-4">
                <h1 className="text-gray-700 text-lg uppercase w-full">{title}</h1>
                <div className="w-full flex items-center justify-end gap-3">
                    <button
                        onClick={exportExcel}
                        className="cursor-pointer flex items-center gap-1 px-3 py-1.5 text-sm bg-green-600 text-white rounded hover:bg-green-700"
                    >
                        <FiDownload size={14} /> Export Excel
                    </button>
                    {add && (
                        <button
                            onClick={() => router.push(add)}
                            className="cursor-pointer flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                            <CgAdd size={14} /> {addButtonText}
                        </button>
                    )}
                </div>
            </div>

            <DataTable
                columns={columns}
                data={data}
                progressPending={loading}
                pagination
                paginationServer
                paginationTotalRows={totalRows}
                paginationDefaultPage={page}
                paginationPerPage={limit}
                paginationRowsPerPageOptions={[5, 10, 25, 50]}
                onChangePage={onPageChange}
                onChangeRowsPerPage={onLimitChange}
                sortServer
                onSort={onSort}
                noDataComponent={<div className="py-6 text-center">No data found</div>}
                highlightOnHover
                dense
                
            />
        </div>
    );
}