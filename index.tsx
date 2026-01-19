import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BookOpen, Calculator, Beaker, Globe, Hourglass, Lightbulb, Search, FileText, Download, LayoutDashboard, Calendar, MessageSquare, Bell, User, Menu, X, ArrowRight, LogOut, Users, AlertTriangle, Clock, Megaphone, Sparkles, ChevronRight, PenTool, Book } from 'lucide-react';

// --- Navbar (Updated Branding) ---
const Navbar = ({ onViewChange, isAdmin = false }: any) => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => onViewChange('home')}>
              <div className="w-8 h-8 bg-primary-700 rounded-md flex items-center justify-center text-white font-bold mr-3 shadow-sm">10</div>
              <div className="flex flex-col justify-center">
                 <span className="hidden lg:block font-bold text-lg text-gray-900 leading-tight">KHO HỌC LIỆU 10CSU</span>
                 <span className="hidden lg:block text-[10px] font-semibold text-primary-700 uppercase tracking-wider">THPT Chuyên Lê Hồng Phong</span>
                 <span className="lg:hidden font-bold text-lg text-gray-900">10CSU - LHP</span>
              </div>
            </div>
            <div className="hidden lg:ml-10 lg:flex lg:space-x-8 items-center">
              {!isAdmin ? (
                 <>
                    <button onClick={() => onViewChange('materials')} className="text-gray-900 px-1 pt-1 border-b-2 border-primary-600 text-sm font-medium">Kho tài liệu</button>
                    <button onClick={() => onViewChange('admin_dashboard')} className="text-gray-500 hover:text-gray-900 px-1 pt-1 border-b-2 border-transparent text-sm font-medium">Admin</button>
                 </>
              ) : (
                 <>
                    <button className="text-gray-900 px-1 pt-1 border-b-2 border-primary-600 text-sm font-medium">Dashboard</button>
                    <button onClick={() => onViewChange('home')} className="text-gray-500 hover:text-gray-900 px-1 pt-1 border-b-2 border-transparent text-sm font-medium">Xem trang chủ</button>
                 </>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-4">
             {isAdmin && <span className="text-sm font-medium text-gray-700 hidden sm:block">admin@10csu.edu</span>}
             <div className="h-9 w-9 rounded-full bg-gray-50 flex items-center justify-center border border-gray-200 text-gray-500">
                <User className="h-5 w-5" />
             </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

// --- Footer (Updated Branding) ---
const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-10 border-b border-gray-100 pb-10 mb-8">
          <div className="md:w-1/2 space-y-5">
            <div>
              <h3 className="text-xl font-extrabold text-primary-800 tracking-tight uppercase leading-snug">KHO HỌC LIỆU LỚP 10 CHUYÊN SỬ <br/> 10CSU</h3>
              <p className="text-sm font-semibold text-gray-800 mt-2 uppercase tracking-wide">Trường THPT Chuyên Lê Hồng Phong, TP. Hồ Chí Minh</p>
            </div>
            <p className="text-sm text-gray-500">© 2025–2026. All rights reserved.</p>
            <div className="pt-2"><span className="inline-flex items-center bg-gray-50 text-gray-700 text-xs px-3 py-1.5 rounded border border-gray-200">Design by <span className="font-bold ml-1">Nguyễn Văn An | GVCN 10CSU</span></span></div>
          </div>
          <div className="md:w-1/2 text-sm text-gray-600 space-y-4 text-justify">
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
              <p className="mb-2 font-medium text-gray-900">Điều khoản sử dụng:</p>
              <p className="leading-relaxed mb-3">Tài liệu phục vụ mục đích học tập – giảng dạy nội bộ. Khi trích dẫn vui lòng ghi rõ nguồn:<span className="font-bold text-primary-700"> “Kho học liệu 10CSU – THPT Chuyên Lê Hồng Phong TP.HCM”</span>.</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 font-medium">
          <p>Phiên bản hệ thống v1.0.0 (Release)</p>
          <div className="mt-2 sm:mt-0 flex items-center space-x-4"><span className="flex items-center"><span className="h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>Hệ thống vận hành ổn định</span></div>
        </div>
      </div>
    </footer>
  );
};

// --- Hero (Updated Branding) ---
const HeroSection = ({ onViewChange }: any) => (
    <div className="relative bg-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30 z-0" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-blue-50/80 to-transparent rounded-l-[100px] z-0 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pb-32">
        <div className="text-center max-w-5xl mx-auto">
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-primary-200 bg-white/60 backdrop-blur-sm shadow-sm text-primary-800 text-sm font-semibold">
              <Sparkles className="w-4 h-4 mr-2 text-primary-600" />
              <span>Chào mừng năm học mới 2024 - 2025</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-4 leading-tight">
            KHO HỌC LIỆU <span className="text-primary-600">LỚP 10 CHUYÊN SỬ</span>
          </h1>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-600 uppercase tracking-widest mb-8">
            THPT CHUYÊN LÊ HỒNG PHONG TP.HCM
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Nền tảng lưu trữ và chia sẻ tri thức nội bộ. <br className="hidden sm:block" />
            Tiếp cận nguồn tài liệu chính thống, chất lượng cao phục vụ học tập và giảng dạy.
          </p>
          <div className="max-w-2xl mx-auto bg-white p-2 rounded-2xl shadow-xl shadow-blue-900/5 border border-gray-100 flex items-center mb-8 transform transition-all duration-300 ring-1 ring-gray-100 focus-within:ring-4 focus-within:ring-primary-100">
            <div className="pl-4 text-gray-400"><Search className="h-6 w-6" /></div>
            <input type="text" placeholder="Nhập tên tài liệu, môn học (VD: Toán, Lịch Sử...)" className="flex-1 h-12 px-4 text-gray-700 placeholder-gray-400 bg-transparent border-none focus:outline-none text-base w-full" />
            <button onClick={() => onViewChange('materials')} className="hidden sm:inline-flex items-center justify-center h-10 px-8 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg">Tìm kiếm</button>
          </div>
        </div>
      </div>
    </div>
);

// --- Info Hub & Subjects (Same logic, simple render) ---
const InfoHub = () => (
    <div className="bg-gray-50/50 py-16 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-red-800 flex items-center mb-4"><Bell className="w-5 h-5 mr-2" /> Bảng tin lớp</h3>
              <div className="space-y-4">
                  <div className="p-3 bg-red-50 rounded border border-red-100"><span className="text-xs font-bold text-red-600 block mb-1">QUAN TRỌNG - 10/01</span>Thông báo nộp bài thu hoạch ngoại khóa</div>
                  <div className="p-3 bg-gray-50 rounded border border-gray-100"><span className="text-xs font-bold text-gray-500 block mb-1">09/01</span>Thay đổi phòng học môn GDQP tuần 20</div>
              </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-blue-800 flex items-center mb-4"><Calendar className="w-5 h-5 mr-2" /> Lịch trình tuần</h3>
              <div className="space-y-4">
                  <div className="flex items-center"><Clock className="w-4 h-4 text-gray-400 mr-2" /><span className="text-sm">08:00 - 10/01: Thi cuối kỳ Toán</span></div>
                  <div className="flex items-center"><Clock className="w-4 h-4 text-gray-400 mr-2" /><span className="text-sm">14:00 - 12/01: Hạn nộp Essay Tiếng Anh</span></div>
              </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-green-800 flex items-center mb-4"><FileText className="w-5 h-5 mr-2" /> Tài liệu mới</h3>
               <div className="space-y-3">
                  <div className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer"><div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center mr-3"><FileText className="w-4 h-4 text-gray-500"/></div><div className="text-sm font-medium">Đề cương Hóa Học HK1</div></div>
                  <div className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer"><div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center mr-3"><FileText className="w-4 h-4 text-gray-500"/></div><div className="text-sm font-medium">Slide Sử chương 4</div></div>
               </div>
          </div>
        </div>
      </div>
    </div>
);

const SubjectShowcase = ({ onViewChange }: any) => {
  const subjects = [
    { name: "Toán học", slug: "math", icon: Calculator, color: "blue", stats: { theory: 12, exercise: 24 } },
    { name: "Tiếng Anh", slug: "english", icon: Globe, color: "purple", stats: { theory: 8, exercise: 15 } },
    { name: "Lịch Sử", slug: "history", icon: Hourglass, color: "orange", stats: { theory: 20, exercise: 5 } },
  ];
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-8">Kho học liệu theo bộ môn</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {subjects.map(sub => (
                <div key={sub.slug} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer" onClick={() => onViewChange('materials')}>
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4"><sub.icon className="w-6 h-6 text-gray-700"/></div>
                    <h3 className="text-xl font-bold mb-2">{sub.name}</h3>
                    <div className="text-sm text-gray-500">{sub.stats.theory} Lý thuyết • {sub.stats.exercise} Bài tập</div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

const LandingView = ({ onViewChange }: any) => (
   <div className="flex-1">
      <HeroSection onViewChange={onViewChange} />
      <InfoHub />
      <SubjectShowcase onViewChange={onViewChange} />
      <div className="bg-primary-900 py-12">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Bạn có tài liệu hay muốn chia sẻ?</h2>
            <button className="inline-block bg-white text-primary-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">Gửi tài liệu ngay</button>
         </div>
      </div>
   </div>
);

// --- Mock Main App ---
const App = () => {
  const [view, setView] = useState('home'); 
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 flex flex-col">
      <div className="bg-amber-50 border-b border-amber-100 p-2 text-center text-xs text-amber-800 font-medium flex items-center justify-center">
         <AlertTriangle className="h-3 w-3 mr-1" />
         PREVIEW MODE: Giao diện mô phỏng (Mock Data).
      </div>
      <Navbar onViewChange={setView} isAdmin={view === 'admin_dashboard'} />
      <div className="flex-1 flex flex-col">
         {view === 'home' && <LandingView onViewChange={setView} />}
         {view === 'materials' && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
               <h1 className="text-3xl font-bold text-gray-900 mb-8">Kho Tài Liệu</h1>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[1,2,3,4,5,6,7,8].map(i => (
                     <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><FileText className="h-5 w-5" /></div>
                            <span className="text-[10px] font-bold uppercase bg-gray-100 px-2 py-1 rounded">Lý thuyết</span>
                        </div>
                        <h3 className="font-bold mb-2 text-gray-900 line-clamp-2">Đề cương ôn tập Toán HK{i} - Năm học 2024</h3>
                        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-xs text-gray-500">
                            <span>PDF • 2.4 MB</span>
                            <span>120 lượt tải</span>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         )}
         {view === 'admin_dashboard' && <div className="p-20 text-center"><h1 className="text-2xl font-bold">Admin Dashboard Demo</h1><p>Vui lòng deploy để sử dụng full chức năng.</p></div>}
      </div>
      {view !== 'admin_dashboard' && <Footer />}
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);