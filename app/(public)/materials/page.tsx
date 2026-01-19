import React from "react";
import { createClient } from "@/lib/supabase/server";
import MaterialsToolbar from "@/components/MaterialsToolbar";
import MaterialCard, { Material } from "@/components/MaterialCard";
import Pagination from "@/components/Pagination";

// Force dynamic rendering because we rely on searchParams
export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: {
    q?: string;
    subject?: string;
    type?: string;
    page?: string;
  };
}

export default async function MaterialsPage({ searchParams }: PageProps) {
  const supabase = createClient();
  
  // 1. Parse Search Params
  const query = searchParams.q || "";
  const subject = searchParams.subject;
  const type = searchParams.type;
  const currentPage = Number(searchParams.page) || 1;
  const itemsPerPage = 12; // Grid 4 cols x 3 rows

  // 2. Build Supabase Query
  let dbQuery = supabase
    .from("materials")
    .select("*", { count: "exact" })
    .eq("visibility", "public")
    .order("published_at", { ascending: false });

  if (subject) {
    dbQuery = dbQuery.eq("subject", subject);
  }

  if (type) {
    dbQuery = dbQuery.eq("type", type);
  }

  if (query) {
    // Simple case-insensitive search on title
    dbQuery = dbQuery.ilike("title", `%${query}%`);
  }

  // 3. Pagination Range
  const from = (currentPage - 1) * itemsPerPage;
  const to = from + itemsPerPage - 1;
  
  // 4. Execute Query
  // Note: We use { count: 'exact' } to get total number of items
  const { data: materials, count, error } = await dbQuery.range(from, to);

  if (error) {
    console.error("Error fetching materials:", error);
    // In a real app, you might want to throw an error or show an error component
  }

  const totalCount = count || 0;
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Kho Tài Liệu</h1>
        <p className="mt-2 text-gray-600">
          Tìm kiếm và tải xuống các tài liệu học tập, bài tập và đề thi.
        </p>
      </div>

      {/* Toolbar (Client Component) */}
      <MaterialsToolbar />

      {/* Results Grid */}
      {materials && materials.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {materials.map((item) => (
            <MaterialCard key={item.id} material={item as Material} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
          <p className="text-gray-500 text-lg">
            Không tìm thấy tài liệu nào phù hợp.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm.
          </p>
        </div>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
        itemsPerPage={itemsPerPage}
        searchParams={searchParams}
      />
    </div>
  );
}
