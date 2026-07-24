import {ChevronLeft, ChevronRight} from "lucide-react";

function Pagination({page, perPage, total, onPageChange}) {
    const totalPages = Math.max(Math.ceil(total / perPage), 1);
    const canGoPrev = page > 1;
    const canGoNext = page < totalPages;

    const startItem = total === 0 ? 0 : (page - 1) * perPage + 1;
    const endItem = Math.min(page * perPage, total)

    return (
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-white">
            <span className="text-sm text-gray-500">
                Showing {startItem}–{endItem} of {total}
            </span>

            <div className="flex items-center gap-2">
                <button
                    onClick={() => onPageChange(page - 1)}
                    disabled={!canGoPrev}
                    className="px-3 py-1.5 text-sm font-medium rounded-md border border-gray-300 text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50">
                    <ChevronLeft size={16}/>
                </button>

                <span className="text-sm text-gray-500 px-2">
                    Page {page} of {totalPages}
                </span>

                <button
                    onClick={() => onPageChange(page + 1)}
                    disabled={!canGoNext}
                    className="px-3 py-1.5 text-sm font-medium rounded-md border border-gray-300 text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50">
                    <ChevronRight size={16}/>
                </button>
            </div>
        </div>
    )
}

export default Pagination