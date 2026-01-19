import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-10 border-b border-gray-100 pb-10 mb-8">
          
          {/* Left Column: Official Branding */}
          <div className="md:w-1/2 space-y-5">
            <div>
              <h3 className="text-xl font-extrabold text-primary-800 tracking-tight uppercase leading-snug">
                KHO HỌC LIỆU LỚP 10 CHUYÊN SỬ <br/> 10CSU
              </h3>
              <p className="text-sm font-semibold text-gray-800 mt-2 uppercase tracking-wide">
                Trường THPT Chuyên Lê Hồng Phong, TP. Hồ Chí Minh
              </p>
            </div>
            
            <p className="text-sm text-gray-500">
              © 2025–2026. All rights reserved.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center bg-gray-50 text-gray-700 text-xs px-3 py-1.5 rounded border border-gray-200">
                Design by <span className="font-bold ml-1">Nguyễn Văn An | GVCN 10CSU</span>
              </span>
            </div>
          </div>

          {/* Right Column: Disclaimer & Legal */}
          <div className="md:w-1/2 text-sm text-gray-600 space-y-4 text-justify">
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
              <p className="mb-2 font-medium text-gray-900">Điều khoản sử dụng:</p>
              <p className="leading-relaxed mb-3">
                Tài liệu phục vụ mục đích học tập – giảng dạy nội bộ. Khi trích dẫn vui lòng ghi rõ nguồn:
                <span className="font-bold text-primary-700"> “Kho học liệu 10CSU – THPT Chuyên Lê Hồng Phong TP.HCM”</span>.
              </p>
              <p className="text-xs text-gray-500 italic border-l-2 border-gray-300 pl-2">
                Một số học liệu có thể chứa tư liệu tham khảo từ sách, báo, website, học thuật; bản quyền thuộc về tác giả/đơn vị sở hữu tương ứng.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar: System Status */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 font-medium">
          <p>Phiên bản hệ thống v1.0.0 (Release)</p>
          <div className="mt-2 sm:mt-0 flex items-center space-x-4">
             <span className="flex items-center">
                <span className="h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                Hệ thống vận hành ổn định
             </span>
             <a href="#" className="hover:text-primary-600 transition-colors">Báo cáo sự cố</a>
          </div>
        </div>
      </div>
    </footer>
  );
}