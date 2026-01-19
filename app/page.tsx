import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/landing/HeroSection";
import InfoHub from "@/components/landing/InfoHub";
import SubjectShowcase from "@/components/landing/SubjectShowcase";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      
      {/* 1. Hero Section: Search & Value Prop */}
      <HeroSection />

      {/* 2. Info Hub: Notices, Schedule, News */}
      <InfoHub />

      {/* 3. Materials: Categorized by Subject -> Type */}
      <SubjectShowcase />

      {/* 4. CTA / Footer Area */}
      <div className="bg-primary-900 py-12">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Bạn có tài liệu hay muốn chia sẻ?</h2>
            <p className="text-primary-200 mb-8 max-w-2xl mx-auto">
               Đóng góp vào kho học liệu chung để giúp đỡ các bạn cùng khóa. Liên hệ với Admin hoặc Ban Cán Sự lớp để gửi tài liệu.
            </p>
            <a href="mailto:admin@10csu.edu" className="inline-block bg-white text-primary-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
               Gửi tài liệu ngay
            </a>
         </div>
      </div>

      <Footer />
    </main>
  );
}