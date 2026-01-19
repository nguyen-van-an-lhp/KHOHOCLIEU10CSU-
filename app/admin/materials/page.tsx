import React from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Plus, Edit, Trash, ExternalLink, FileText } from "lucide-react";
import { formatDate } from "@/lib/utils";

// Prevent caching for admin dashboard to see latest status
export const dynamic = "force-dynamic";

export default async function AdminMaterialsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return (
       <div className="flex flex-col items-center justify-center py-20 bg-white rounded-lg shadow">
          <div className="bg-red-100 p-3 rounded-full mb-4">
             <FileText className="h-6 w-6 text-red-600" />
          </div>
          <p className="text-gray-900 font-medium mb-2">Truy cập bị từ chối</p>
          <p className="text-gray-500 text-sm mb-4">Vui lòng đăng nhập để quản lý tài liệu.</p>
          <Link href="/admin/login" className="px-4 py-2 bg-primary-600 text-white rounded-md text-sm font-medium hover:bg-primary-700">
             Đăng nhập ngay
          </Link>
       </div>
    );
  }

  // Fetch all materials (Admin can see everything)
  const { data: materials, error } = await supabase
    .from("materials")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return <div className="p-4 bg-red-50 text-red-600 rounded">Error loading materials</div>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý Tài liệu</h1>
          <p className="text-sm text-gray-500 mt-1">Danh sách tất cả tài liệu trong hệ thống</p>
        </div>
        <Link
          href="/admin/materials/new"
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          Thêm mới
        </Link>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tiêu đề
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Môn / Loại
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày đăng
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {materials && materials.length > 0 ? (
                materials.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                         <div className="flex-shrink-0 h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <FileText className="h-5 w-5 text-gray-500" />
                         </div>
                         <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 max-w-[200px] truncate" title={item.title}>
                              {item.title}
                            </div>
                            <div className="text-xs text-gray-500">{item.download_count} lượt tải • {item.file_type || 'FILE'}</div>
                         </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 capitalize">{item.subject}</div>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        item.type === 'theory' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {item.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        item.visibility === 'public' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {item.visibility}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(item.published_at)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                      <Link href={`/materials/${item.slug}`} target="_blank" className="text-gray-400 hover:text-gray-600 inline-block" title="Xem public">
                         <ExternalLink className="h-4 w-4" />
                      </Link>
                      <Link href={`/admin/materials/${item.id}/edit`} className="text-primary-600 hover:text-primary-900 inline-block" title="Sửa">
                         <Edit className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                   <td colSpan={5} className="px-6 py-10 text-center text-sm text-gray-500">
                      Chưa có tài liệu nào. <Link href="/admin/materials/new" className="text-primary-600 font-medium">Thêm ngay</Link>
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
