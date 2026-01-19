import React from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { LayoutDashboard, FileText, Megaphone, LogOut } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      <header className="bg-white shadow-sm z-20 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary-600 text-white p-1.5 rounded font-bold text-lg">10</div>
            <Link href="/admin" className="font-bold text-xl text-gray-900 tracking-tight">
              CSU Manager
            </Link>
          </div>
          {user && (
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                 <div className="text-sm font-medium text-gray-900">Admin</div>
                 <div className="text-xs text-gray-500">{user.email}</div>
              </div>
              <form action="/auth/signout" method="post">
                 <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                    <LogOut className="h-5 w-5" />
                 </button>
              </form>
            </div>
          )}
        </div>
      </header>

      <div className="flex flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 gap-8">
        {/* Sidebar */}
        <aside className="w-64 hidden md:block flex-shrink-0">
          <nav className="space-y-1 sticky top-24">
            <Link
              href="/admin"
              className="text-gray-900 hover:bg-white hover:shadow-sm group flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-all"
            >
              <LayoutDashboard className="text-gray-500 group-hover:text-primary-600 mr-3 h-5 w-5" />
              Tổng quan
            </Link>
            <Link
              href="/admin/materials"
              className="text-gray-900 hover:bg-white hover:shadow-sm group flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-all"
            >
              <FileText className="text-gray-500 group-hover:text-primary-600 mr-3 h-5 w-5" />
              Kho tài liệu
            </Link>
             <Link
              href="#"
              className="text-gray-900 hover:bg-white hover:shadow-sm group flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-all opacity-60 cursor-not-allowed"
              title="Tính năng đang phát triển"
            >
              <Megaphone className="text-gray-500 group-hover:text-primary-600 mr-3 h-5 w-5" />
              Thông báo (Coming soon)
            </Link>
          </nav>

          <div className="mt-8 bg-blue-50 rounded-xl p-4 border border-blue-100">
             <h4 className="text-xs font-semibold text-blue-800 uppercase tracking-wider mb-2">Note từ Tech Lead</h4>
             <p className="text-xs text-blue-600 leading-relaxed">
                Hệ thống đang chạy trên Supabase. Đừng quên check RLS policies khi thêm bảng mới.
             </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}