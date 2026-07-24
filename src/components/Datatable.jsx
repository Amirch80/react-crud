import {ChevronDown, ChevronsUpDown, ChevronUp, Loader2} from "lucide-react";

function Datatable({
                       columns,
                       data,
                       sortConfig = {field: null, direction: "asc"},
                       onSortChange,
                       filters= {},
                       onFilterChange,
                       isLoading = false,
                       emptyMessage = 'No Data Found'
                   }) {

    const handleSort = (field) => {
        if (sortConfig.field !== field) {
            onSortChange({field: field, direction: "asc"})
        } else if (sortConfig.direction === "asc") {
            onSortChange({field: field, direction: "desc"})
        } else {
            onSortChange({field: null, direction: "asc"})
        }
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-separate border-spacing-0">
                <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="[&>th:first-child]:rounded-ss-md [&>th:last-child]:rounded-se-md">
                    {columns.map((col) => (
                        <th
                            key={col.key}
                            className="px-4 py-3 font-semibold text-gray-600 align-bottom">
                            {col.filterable && (
                                <select
                                    value={filters[col.key] || ""}
                                    onChange={(e) =>
                                        onFilterChange?.(col.key, e.target.value || undefined)
                                    }
                                    className="mb-2 w-full text-sm font-normal border border-gray-300 rounded-md px-2 py-1 bg-gray-200/20 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                    <option value="">All</option>
                                    {col.filterOptions?.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            )}
                            <div
                                onClick={() => col.sortable && handleSort(col.key)}
                                className={`inline-flex items-center gap-1 ${
                                    col.sortable ? "cursor-pointer select-none hover:text-gray-800" : ""
                                }`}>
                                {col.sortable && (
                                    sortConfig.field === col.key ? (
                                        sortConfig.direction === "asc" ? (
                                            <ChevronUp size={14} className="text-gray-500"/>
                                        ) : (
                                            <ChevronDown size={14} className="text-gray-500"/>
                                        )
                                    ) : (
                                        <ChevronsUpDown size={14} className="text-gray-300"/>
                                    )
                                )}
                                {col.header}
                            </div>
                        </th>
                    ))}
                </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">
                {isLoading ? (
                    <tr>
                        <td colSpan={columns.length} className="px-4 py-10 text-center text-gray-400">
                            <div className="flex items-center justify-center gap-2">
                                <Loader2 size={18} className="animate-spin"/>
                                Loading...
                            </div>
                        </td>
                    </tr>
                ) : data.length === 0 ? (
                    <tr>
                        <td
                            colSpan={columns.length}
                            className="px-4 py-8 text-center text-gray-500">
                            {emptyMessage}
                        </td>
                    </tr>
                ) : (
                    data.map((row, rowIndex) => (
                        <tr
                            key={row.id ?? rowIndex}
                            className="hover:bg-gray-100 transition-colors [&>td]:border-t [&>td]:border-gray-200">
                            {columns.map((col) => (
                                <td key={col.key} className="px-4 py-3 text-gray-700">
                                    {col.render ? col.render(row) : row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))
                )}
                </tbody>
            </table>
        </div>
    );
}

export default Datatable;