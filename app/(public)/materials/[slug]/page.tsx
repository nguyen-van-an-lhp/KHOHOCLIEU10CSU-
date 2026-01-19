import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatBytes, formatDate, SUBJECT_LABELS, TYPE_LABELS } from "@/lib/utils";
import { ArrowLeft, Calendar, FileText, Tag, User } from "lucide-react";
import DownloadButton from "@/components/DownloadButton";
import type { Metadata, ResolvingMetadata } from "next";

// Define props
interface PageProps {
  params: { slug: string };
}

// 1. Generate Metadata for SEO
export async function generateMetadata(
  { params }: PageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const supabase = createClient();
  const { data: material } = await supabase
    .from("materials")
    .select("title, description")
    .eq("slug", params.slug)
    .single();

  if (!material) {
    return {
      title: "Không tìm thấy tài liệu",
    };
  }

  return {
    title: `${material.title} | 10CSU Materials`,
    description: material.description || `Tải xuống tài liệu ${material.title}`,
  };
}

// 2. Main Page Component
export default async function MaterialDetailPage({ params }: PageProps) {
  const supabase = createClient();

  // Fetch material data
  const { data: material, error } = await supabase
    .from("materials")
    .select("*")
    .eq("slug", params.slug)
    .single();

  if (error || !material) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-primary-600">
          Trang chủ
        </Link>
        <span className="mx-2">/</span>
        <Link href="/materials" className="hover:text-primary-600">
          Tài liệu
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 truncate max-w-[200px] sm:max-w-md">
          {material.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 sm:p-8">
            {/* Header */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {SUBJECT_LABELS[material.subject] || material.subject}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                {TYPE_LABELS[material.type] || material.type}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              {material.title}
            </h1>

            <div className="flex items-center text-sm text-gray-500 mb-8 border-b border-gray-100 pb-6">
              <Calendar className="h-4 w-4 mr-1.5" />
              <span className="mr-4">
                Đăng ngày {formatDate(material.published_at)}
              </span>
              <FileText className="h-4 w-4 mr-1.5" />
              <span>
                {material.download_count} lượt tải
              </span>
            </div>

            {/* Description */}
            <div className="prose prose-blue max-w-none text-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Mô tả tài liệu
              </h3>
              <p className="whitespace-pre-line">
                {material.description ||
                  "Chưa có mô tả chi tiết cho tài liệu này."}
              </p>
            </div>
            
            {/* Tags */}
            {material.tags && material.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                  <Tag className="h-4 w-4 mr-2" />
                  Tags (Mentors)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {material.tags.map((tag: string, index: number) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-md text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors cursor-default"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <div className="flex justify-start">
             <Link 
                href="/materials" 
                className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700"
             >
                <ArrowLeft className="mr-1 h-4 w-4" />
                Quay lại danh sách
             </Link>
          </div>
        </div>

        {/* Right Column: Sidebar (Download & Info) */}
        <div className="lg:col-span-1 space-y-6">
          {/* Download Card */}
          <DownloadButton 
             materialId={material.id}
             fileName={material.file_name || material.title}
             fileSize={formatBytes(material.file_size_bytes || 0)}
             fileType={material.file_type || "PDF"}
          />

          {/* Helper Card */}
          <div className="bg-blue-50 rounded-xl border border-blue-100 p-5">
            <h4 className="text-sm font-semibold text-blue-900 mb-2">
              Bạn cần hỗ trợ?
            </h4>
            <p className="text-sm text-blue-700 mb-4">
              Nếu tài liệu bị lỗi hoặc không tải được, vui lòng liên hệ với đội ngũ mentor.
            </p>
            <button className="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg transition-colors">
              Báo lỗi tài liệu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
