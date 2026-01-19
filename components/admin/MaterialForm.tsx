"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { generateSlug } from "@/lib/utils/slug";
import { Upload, X, Loader2 } from "lucide-react";

interface MaterialFormProps {
  initialData?: any; // If present, it's Edit mode
}

export default function MaterialForm({ initialData }: MaterialFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  // Form State
  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [subject, setSubject] = useState(initialData?.subject || "math");
  const [type, setType] = useState(initialData?.type || "theory");
  const [visibility, setVisibility] = useState(initialData?.visibility || "public");
  const [tags, setTags] = useState(initialData?.tags?.join(", ") || "");
  const [description, setDescription] = useState(initialData?.description || "");
  
  // File State
  const [file, setFile] = useState<File | null>(null);
  const [currentFileUrl, setCurrentFileUrl] = useState(initialData?.file_url || "");

  // Auto-generate slug from title if creating new
  useEffect(() => {
    if (!initialData && title) {
      setSlug(generateSlug(title));
    }
  }, [title, initialData]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let finalFileUrl = currentFileUrl;
      let finalFileSize = initialData?.file_size_bytes;
      let finalFileType = initialData?.file_type;
      let finalFileName = initialData?.file_name;

      // 1. Handle File Upload if new file selected
      if (file) {
        setUploading(true);
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("materials")
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        // Get Public URL
        const { data: { publicUrl } } = supabase.storage
          .from("materials")
          .getPublicUrl(filePath);

        finalFileUrl = publicUrl;
        finalFileSize = file.size;
        finalFileType = fileExt;
        finalFileName = file.name;
        setUploading(false);
      }

      // 2. Prepare Payload
      const payload = {
        title,
        slug,
        subject,
        type,
        visibility,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        description,
        file_url: finalFileUrl,
        file_name: finalFileName,
        file_type: finalFileType,
        file_size_bytes: finalFileSize,
      };

      // 3. Send to API
      const url = initialData 
        ? `/api/admin/materials/${initialData.id}`
        : `/api/admin/materials`;
      
      const method = initialData ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Something went wrong");
      }

      router.push("/admin/materials");
      router.refresh();
    } catch (error: any) {
      console.error("Submit Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Tiêu đề</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Slug (URL)</label>
          <input
            type="text"
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm bg-gray-50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Môn học</label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          >
            <option value="math">Toán</option>
            <option value="english">Tiếng Anh</option>
            <option value="history">Lịch Sử</option>
            <option value="physics">Vật Lý</option>
            <option value="chemistry">Hóa Học</option>
            <option value="other">Khác</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Loại</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          >
            <option value="theory">Lý thuyết</option>
            <option value="exercise">Bài tập</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700">
            Tags (cách nhau bởi dấu phẩy)
          </label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="Ví dụ: ICU, Mindmap, Quizlet"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Mô tả</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700">File tài liệu</label>
          {currentFileUrl && (
             <p className="text-xs text-green-600 mb-2">Đang có file: {initialData?.file_name || "File hiện tại"}</p>
          )}
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <Upload className="mx-auto h-12 w-12 text-gray-400" />
              <div className="flex text-sm text-gray-600">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                >
                  <span>Upload a file</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500">PDF, DOCX, JPG up to 50MB</p>
            </div>
          </div>
          {file && <p className="mt-2 text-sm text-gray-900">Selected: {file.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Hiển thị</label>
          <select
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          >
            <option value="public">Công khai (Public)</option>
            <option value="hidden">Ẩn (Hidden)</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => router.back()}
          className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 mr-3"
        >
          Hủy
        </button>
        <button
          type="submit"
          disabled={loading || uploading}
          className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-70"
        >
          {(loading || uploading) ? (
            <>
               <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
               {uploading ? "Đang upload..." : "Đang lưu..."}
            </>
          ) : (
            "Lưu tài liệu"
          )}
        </button>
      </div>
    </form>
  );
}
