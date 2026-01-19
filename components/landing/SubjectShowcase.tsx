import React from "react";
import Link from "next/link";
import { Calculator, Globe, Hourglass, Lightbulb, Beaker, ChevronRight, Book, PenTool } from "lucide-react";

export default function SubjectShowcase() {
  const subjects = [
    { 
      name: "Toán học", 
      slug: "math", 
      icon: Calculator, 
      color: "blue",
      stats: { theory: 12, exercise: 24 } 
    },
    { 
      name: "Tiếng Anh", 
      slug: "english", 
      icon: Globe, 
      color: "purple",
      stats: { theory: 8, exercise: 15 } 
    },
    { 
      name: "Lịch Sử", 
      slug: "history", 
      icon: Hourglass, 
      color: "orange",
      stats: { theory: 20, exercise: 5 } 
    },
    { 
      name: "Vật Lý", 
      slug: "physics", 
      icon: Lightbulb, 
      color: "cyan",
      stats: { theory: 10, exercise: 18 } 
    },
    { 
      name: "Hóa Học", 
      slug: "chemistry", 
      icon: Beaker, 
      color: "emerald",
      stats: { theory: 7, exercise: 12 } 
    },
  ];

  const getColorClasses = (color: string) => {
    const map: any = {
      blue: "bg-blue-50 text-blue-600 border-blue-100 group-hover:border-blue-200",
      purple: "bg-purple-50 text-purple-600 border-purple-100 group-hover:border-purple-200",
      orange: "bg-orange-50 text-orange-600 border-orange-100 group-hover:border-orange-200",
      cyan: "bg-cyan-50 text-cyan-600 border-cyan-100 group-hover:border-cyan-200",
      emerald: "bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:border-emerald-200",
    };
    return map[color] || map.blue;
  };

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
           <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Kho học liệu theo bộ môn</h2>
              <p className="mt-4 text-lg text-gray-600">
                Tài liệu được phân loại chi tiết giúp bạn dễ dàng ôn tập theo từng chuyên đề.
              </p>
           </div>
           <Link href="/materials" className="hidden md:flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors">
              Xem tất cả tài liệu <ChevronRight className="ml-1 w-5 h-5" />
           </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {subjects.map((sub) => (
            <div key={sub.slug} className={`group rounded-2xl border p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-white ${getColorClasses(sub.color).split(" ")[2]}`}>
              <div className="flex items-center justify-between mb-6">
                 <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${getColorClasses(sub.color).split(" ").slice(0, 2).join(" ")}`}>
                    <sub.icon className="w-7 h-7" />
                 </div>
                 <span className="text-3xl font-extrabold text-gray-200 group-hover:text-gray-100 transition-colors">
                    {sub.slug.substring(0, 2).toUpperCase()}
                 </span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">{sub.name}</h3>
              
              <div className="space-y-2">
                 <Link href={`/materials?subject=${sub.slug}&type=theory`} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 transition-all group/item">
                    <div className="flex items-center text-gray-600 group-hover/item:text-gray-900">
                       <Book className="w-4 h-4 mr-3 text-gray-400" />
                       <span className="text-sm font-medium">Lý thuyết</span>
                    </div>
                    <span className="text-xs font-semibold bg-white border border-gray-200 px-2 py-0.5 rounded text-gray-500">{sub.stats.theory}</span>
                 </Link>
                 
                 <Link href={`/materials?subject=${sub.slug}&type=exercise`} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 transition-all group/item">
                    <div className="flex items-center text-gray-600 group-hover/item:text-gray-900">
                       <PenTool className="w-4 h-4 mr-3 text-gray-400" />
                       <span className="text-sm font-medium">Bài tập & Đề thi</span>
                    </div>
                    <span className="text-xs font-semibold bg-white border border-gray-200 px-2 py-0.5 rounded text-gray-500">{sub.stats.exercise}</span>
                 </Link>
              </div>
            </div>
          ))}

          {/* Card "Khác" for other subjects */}
          <div className="rounded-2xl border border-dashed border-gray-300 p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
             <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4 text-gray-400">
                <ChevronRight className="w-6 h-6" />
             </div>
             <h3 className="text-lg font-medium text-gray-900">Các môn khác</h3>
             <p className="text-sm text-gray-500 mt-2">GDQP, Tin học, Công nghệ...</p>
             <Link href="/materials" className="mt-4 text-sm font-semibold text-primary-600 hover:text-primary-700">
                Khám phá thêm
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}