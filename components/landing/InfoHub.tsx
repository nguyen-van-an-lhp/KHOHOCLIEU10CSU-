import React from "react";
import { Bell, Calendar, Clock, ChevronRight, FileText, AlertCircle } from "lucide-react";

export default function InfoHub() {
  const notices = [
    { id: 1, title: "Thông báo nộp bài thu hoạch ngoại khóa", date: "10/01", priority: "high" },
    { id: 2, title: "Thay đổi phòng học môn GDQP tuần 20", date: "09/01", priority: "normal" },
    { id: 3, title: "Đăng ký tham gia CLB Sử học đợt 2", date: "08/01", priority: "normal" },
  ];

  const schedule = [
    { time: "08:00 - 10/01", event: "Thi cuối kỳ Toán", type: "exam" },
    { time: "14:00 - 12/01", event: "Hạn nộp Essay Tiếng Anh", type: "deadline" },
    { time: "07:30 - 15/01", event: "Sinh hoạt lớp chủ điểm T1", type: "event" },
  ];

  const updates = [
    { title: "Đề cương ôn tập Hóa Học HK1", author: "Ban Cán Sự", time: "2 giờ trước" },
    { title: "Slide bài giảng Lịch Sử chương 4", author: "GV. An", time: "5 giờ trước" },
    { title: "Tổng hợp từ vựng Unit 6-8", author: "Mentor Mai", time: "1 ngày trước" },
  ];

  return (
    <div className="bg-gray-50/50 py-16 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Column 1: Bảng tin (Notices) */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-50 bg-red-50/50 flex justify-between items-center">
              <h3 className="font-bold text-red-800 flex items-center">
                <Bell className="w-5 h-5 mr-2" /> Bảng tin lớp
              </h3>
              <span className="text-xs font-semibold text-red-600 bg-red-100 px-2 py-1 rounded-full">Mới</span>
            </div>
            <div className="divide-y divide-gray-50">
              {notices.map((notice) => (
                <div key={notice.id} className="p-4 hover:bg-gray-50 transition-colors group cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                      notice.priority === 'high' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-blue-50 text-blue-600 border-blue-100'
                    }`}>
                      {notice.priority === 'high' ? 'Quan trọng' : 'Thông báo'}
                    </span>
                    <span className="text-xs text-gray-400">{notice.date}</span>
                  </div>
                  <h4 className="text-sm font-medium text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                    {notice.title}
                  </h4>
                </div>
              ))}
            </div>
            <div className="p-3 bg-gray-50 text-center">
              <button className="text-xs font-medium text-gray-500 hover:text-primary-600 flex items-center justify-center w-full">
                Xem tất cả <ChevronRight className="w-3 h-3 ml-1" />
              </button>
            </div>
          </div>

          {/* Column 2: Lịch trình (Schedule) */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-50 bg-blue-50/50 flex justify-between items-center">
              <h3 className="font-bold text-blue-800 flex items-center">
                <Calendar className="w-5 h-5 mr-2" /> Lịch trình tuần
              </h3>
              <span className="text-xs text-blue-600">Tuần 20</span>
            </div>
            <div className="p-6">
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
                {schedule.map((item, idx) => (
                  <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                     {/* Timeline Dot */}
                    <div className="absolute left-0 w-5 h-5 rounded-full border-2 border-white bg-blue-500 shadow md:left-1/2 md:-translate-x-1/2" />
                    
                    <div className="ml-10 md:ml-0 md:w-[45%] p-3 bg-white border border-gray-100 rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                      <div className="flex items-center text-xs text-gray-500 mb-1">
                        <Clock className="w-3 h-3 mr-1" /> {item.time}
                      </div>
                      <div className="font-medium text-gray-800 text-sm">{item.event}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Mới cập nhật (Updates) */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
             <div className="px-6 py-4 border-b border-gray-50 bg-green-50/50">
              <h3 className="font-bold text-green-800 flex items-center">
                <FileText className="w-5 h-5 mr-2" /> Tài liệu mới
              </h3>
            </div>
            <div className="p-4 space-y-4">
              {updates.map((update, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg border border-transparent hover:border-gray-200 hover:bg-gray-50 transition-all">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                     <FileText className="w-5 h-5 text-gray-500" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">{update.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                       {update.author} • {update.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}