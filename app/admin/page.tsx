import React from "react";
import { createClient } from "@/lib/supabase/server";
import { Users, FileText, Download, Calendar, Bell, AlertTriangle, Clock } from "lucide-react";
import { formatDate } from "@/lib/utils";

// Stats Card Component
const StatCard = ({ title, value, subtext, icon: Icon, color }: any) => (
  <div className="bg-white overflow-hidden rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="p-5">
      <div className="flex items-center">
        <div className={`flex-shrink-0 p-3 rounded-lg ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="ml-5 w-0 flex-1">
          <dl>
            <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
            <dd>
              <div className="text-2xl font-bold text-gray-900">{value}</div>
            </dd>
          </dl>
        </div>
      </div>
    </div>
    <div className="bg-gray-50 px-5 py-3">
      <div className="text-sm text-gray-500">{subtext}</div>
    </div>
  </div>
);

// Schedule/Notice Item Component
const NoticeItem = ({ type, title, time, author }: any) => {
   const styles = {
      schedule: { icon: Calendar, bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-l-4 border-blue-500' },
      exam: { icon: Clock, bg: 'bg-red-100', text: 'text-red-600', border: 'border-l-4 border-red-500' },
      notice: { icon: Bell, bg: 'bg-green-100', text: 'text-green-600', border: 'border-l-4 border-green-500' },
      alert: { icon: AlertTriangle, bg: 'bg-amber-100', text: 'text-amber-600', border: 'border-l-4 border-amber-500' }
   };
   const style = styles[type as keyof typeof styles] || styles.notice;
   const Icon = style.icon;

   return (
      <div className={`bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-3 flex items-start ${style.border}`}>
         <div className={`flex-shrink-0 p-2 rounded-full ${style.bg} ${style.text} mr-4`}>
            <Icon className="h-5 w-5" />
         </div>
         <div className="flex-1">
            <h4 className="text-sm font-bold text-gray-900">{title}</h4>
            <p className="text-xs text-gray-500 mt-1">{time} • Đăng bởi <span className="font-medium text-gray-700">{author}</span></p>
         </div>
      </div>
   );
}

export default async function AdminDashboard() {
  const supabase = createClient();

  // 1. Fetch Stats
  const { count: materialCount } = await supabase.from("materials").select("*", { count: "exact", head: true });
  // In real app, calculate actual downloads sum. Here we mock or use a separate query.
  const { data: materials } = await supabase.from("materials").select("download_count").limit(1000);
  const totalDownloads = materials?.reduce((acc, curr) => acc + (curr.download_count || 0), 0) || 0;

  // 2. Fetch Recent Announcements (Mocking data for now if table empty)
  // const { data: announcements } = await supabase.from("announcements").select("*").limit(5);
  
  // MOCK ANNOUNCEMENTS for Demo
  const announcements = [
     { id: 1, type: 'exam', title: 'Lịch thi cuối kỳ môn Giải tích 1', time: '15/12/2024 - 08:00', author: 'Phòng Đào Tạo' },
     { id: 2, type: 'schedule', title: 'Học bù môn Tiếng Anh Unit 5', time: '10/12/2024 - 14:00', author: 'Lớp trưởng 10CSU' },
     { id: 3, type: 'alert', title: 'Hạn nộp bài tập lớn Cấu trúc dữ liệu', time: '12/12/2024', author: 'Mentor Lâm' },
     { id: 4, type: 'notice', title: 'Thông báo nghỉ lễ Giáng Sinh', time: '20/12/2024', author: 'Ban Cán Sự' },
  ];

  return (
    <div className="space-y-8">
      {/* Hero / Welcome Section */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-900 rounded-2xl shadow-xl overflow-hidden relative">
         <div className="absolute top-0 right-0 opacity-10">
            <FileText className="h-64 w-64 text-white transform rotate-12 translate-x-10 -translate-y-10" />
         </div>
         <div className="px-8 py-10 relative z-10">
            <h1 className="text-3xl font-bold text-white mb-2">Xin chào, Admin 👋</h1>
            <p className="text-primary-100 max-w-2xl text-lg">
               Đây là trung tâm điều hành 10CSU. Kiểm soát tài liệu, theo dõi lịch trình và đảm bảo mọi thông tin đến sinh viên một cách chính xác nhất.
            </p>
         </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard 
           title="Tổng số Tài liệu" 
           value={materialCount || 0} 
           subtext="+5 trong tuần này" 
           icon={FileText} 
           color="bg-blue-500" 
        />
        <StatCard 
           title="Tổng lượt tải xuống" 
           value={totalDownloads} 
           subtext="Tăng trưởng 12%" 
           icon={Download} 
           color="bg-green-500" 
        />
        <StatCard 
           title="Admin hoạt động" 
           value="3" 
           subtext="Đang trực tuyến" 
           icon={Users} 
           color="bg-purple-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Left Column: Announcements & Schedule */}
         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-lg font-bold text-gray-900 flex items-center">
                  <Bell className="mr-2 h-5 w-5 text-primary-600" />
                  Bảng tin & Lịch trình
               </h3>
               <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">Thêm thông báo</button>
            </div>
            <div className="space-y-1">
               {announcements.map((item) => (
                  <NoticeItem key={item.id} {...item} />
               ))}
            </div>
         </div>

         {/* Right Column: Quick Tips / Mentor Notes */}
         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
               <AlertTriangle className="mr-2 h-5 w-5 text-amber-500" />
               Lưu ý từ Mentors
            </h3>
            <div className="prose prose-sm text-gray-600">
               <ul className="space-y-2">
                  <li>🔹 <strong>Toán cao cấp:</strong> Sinh viên hay sai ở phần tích phân suy rộng. Cần upload thêm bài tập phần này.</li>
                  <li>🔹 <strong>Vật lý:</strong> Slide bài giảng chương 3 đang bị lỗi font, cần fix lại trước ngày 15.</li>
                  <li>🔹 <strong>Hệ thống:</strong> Dung lượng server đang ổn định (40%).</li>
               </ul>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100">
               <h4 className="text-sm font-bold text-gray-900 mb-3">Tài liệu mới đăng gần đây</h4>
               {/* Simplified list of recent materials */}
               <ul className="space-y-3">
                  <li className="flex justify-between text-sm">
                     <span className="text-gray-600 truncate max-w-[200px]">Đề thi mẫu Tiếng Anh...</span>
                     <span className="text-gray-400">2 giờ trước</span>
                  </li>
                  <li className="flex justify-between text-sm">
                     <span className="text-gray-600 truncate max-w-[200px]">Slide Giải tích chương 2</span>
                     <span className="text-gray-400">5 giờ trước</span>
                  </li>
                  <li className="flex justify-between text-sm">
                     <span className="text-gray-600 truncate max-w-[200px]">Bài tập lớn C++</span>
                     <span className="text-gray-400">1 ngày trước</span>
                  </li>
               </ul>
            </div>
         </div>
      </div>
    </div>
  );
}