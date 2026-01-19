import React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  itemsPerPage: number;
  searchParams: Record<string, string | string[] | undefined>;
}

export default function Pagination({
  currentPage,
  totalPages,
  totalCount,
  itemsPerPage,
  searchParams,
}: PaginationProps) {
  const createPageUrl = (page: number) => {
    const params = new URLSearchParams();
    // Copy existing params
    Object.entries(searchParams).forEach(([key, value]) => {
      if (key !== "page" && typeof value === "string") {
        params.set(key, value);
      }
    });
    params.set("page", page.toString());
    return `/materials?${params.toString()}`;
  };

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalCount);

  if (totalCount === 0) return null;

  return (
    <div className="mt-10 flex items-center justify-between border-t border-gray-200 pt-6">
      {/* Mobile View */}
      <div className="flex-1 flex justify-between sm:hidden">
        <Link
          href={currentPage > 1 ? createPageUrl(currentPage - 1) : "#"}
          className={cn(
            "relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50",
            currentPage <= 1 && "pointer-events-none opacity-50"
          )}
        >
          Trước
        </Link>
        <Link
          href={currentPage < totalPages ? createPageUrl(currentPage + 1) : "#"}
          className={cn(
            "ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50",
            currentPage >= totalPages && "pointer-events-none opacity-50"
          )}
        >
          Sau
        </Link>
      </div>

      {/* Desktop View */}
      <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-700">
            Hiển thị <span className="font-medium">{startItem}</span> đến{" "}
            <span className="font-medium">{endItem}</span> trong{" "}
            <span className="font-medium">{totalCount}</span> tài liệu
          </p>
        </div>
        <div>
          <nav
            className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
            aria-label="Pagination"
          >
            <Link
              href={currentPage > 1 ? createPageUrl(currentPage - 1) : "#"}
              className={cn(
                "relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50",
                currentPage <= 1 && "pointer-events-none opacity-50"
              )}
            >
              <span className="sr-only">Previous</span>
              <ChevronLeft className="h-5 w-5" />
            </Link>

            {/* Simple Page Numbers logic: show current, prev, next. For prod, use a better algorithm */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(
                (p) =>
                  p === 1 ||
                  p === totalPages ||
                  (p >= currentPage - 1 && p <= currentPage + 1)
              )
              .map((page, index, array) => {
                const isGap = index > 0 && page - array[index - 1] > 1;
                return (
                  <React.Fragment key={page}>
                    {isGap && (
                      <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                        ...
                      </span>
                    )}
                    <Link
                      href={createPageUrl(page)}
                      className={cn(
                        "relative inline-flex items-center px-4 py-2 border text-sm font-medium",
                        currentPage === page
                          ? "z-10 bg-primary-50 border-primary-500 text-primary-600"
                          : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
                      )}
                    >
                      {page}
                    </Link>
                  </React.Fragment>
                );
              })}

            <Link
              href={currentPage < totalPages ? createPageUrl(currentPage + 1) : "#"}
              className={cn(
                "relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50",
                currentPage >= totalPages && "pointer-events-none opacity-50"
              )}
            >
              <span className="sr-only">Next</span>
              <ChevronRight className="h-5 w-5" />
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
