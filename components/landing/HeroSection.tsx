"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Sparkles, ArrowRight, BookOpen } from "lucide-react";

export default function HeroSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (searchTerm.trim()) {
      router.push(`/materials?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push('/materials');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="relative bg-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30 z-0" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-blue-50/80 to-transparent rounded-l-[100px] z-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pb-32">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-8 animate-fade-in-up">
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

          {/* Quick Search Box */}
          <div className="max-w-2xl mx-auto bg-white p-2 rounded-2xl shadow-xl shadow-blue-900/5 border border-gray-100 flex items-center mb-8 transform transition-all duration-300 ring-1 ring-gray-100 focus-within:ring-4 focus-within:ring-primary-100">
            <div className="pl-4 text-gray-400">
              <Search className="h-6 w-6" />
            </div>
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Nhập tên tài liệu, môn học (VD: Toán, Lịch Sử...)"
              className="flex-1 h-12 px-4 text-gray-700 placeholder-gray-400 bg-transparent border-none focus:ring-0 focus:outline-none text-base w-full"
            />
            <button 
              onClick={handleSearch}
              className="hidden sm:inline-flex items-center justify-center h-10 px-8 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg"
            >
              Tìm kiếm
            </button>
          </div>
           
           {/* Mobile Action Buttons */}
           <div className="sm:hidden w-full px-4 flex flex-col gap-3">
              <button 
                onClick={handleSearch}
                className="w-full flex items-center justify-center h-12 rounded-xl bg-primary-600 text-white font-bold shadow-md active:scale-95 transition-transform"
              >
                Tìm kiếm <Search className="ml-2 h-4 w-4" />
              </button>
              <Link 
                href="/materials"
                className="w-full flex items-center justify-center h-12 rounded-xl bg-white text-gray-700 font-bold border border-gray-200 shadow-sm active:scale-95 transition-transform"
              >
                Xem tất cả tài liệu <BookOpen className="ml-2 h-4 w-4" />
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
}