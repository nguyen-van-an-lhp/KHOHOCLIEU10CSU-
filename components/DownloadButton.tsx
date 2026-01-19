"use client";

import React, { useState } from "react";
import { Download, Loader2 } from "lucide-react";

interface DownloadButtonProps {
  materialId: string;
  fileName: string;
  fileSize: string;
  fileType: string;
}

export default function DownloadButton({
  materialId,
  fileName,
  fileSize,
  fileType,
}: DownloadButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
    try {
      setIsLoading(true);
      
      // Call our API to increment counter and get the real URL
      const response = await fetch(`/api/download/${materialId}`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Download failed");
      }

      const data = await response.json();
      
      if (data.url) {
        // Open the file in a new tab to trigger browser download behavior
        window.open(data.url, "_blank");
      }
    } catch (error) {
      console.error("Error downloading file:", error);
      alert("Có lỗi xảy ra khi tải xuống. Vui lòng thử lại sau.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Tải xuống tài liệu</h3>
      
      <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
        <div className="flex flex-col">
          <span className="uppercase font-medium text-gray-900">{fileType || "FILE"}</span>
          <span>Định dạng</span>
        </div>
        <div className="h-8 w-px bg-gray-200 mx-4"></div>
        <div className="flex flex-col text-right">
          <span className="font-medium text-gray-900">{fileSize}</span>
          <span>Kích thước</span>
        </div>
      </div>

      <button
        onClick={handleDownload}
        disabled={isLoading}
        className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 md:text-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
            Đang xử lý...
          </>
        ) : (
          <>
            <Download className="-ml-1 mr-2 h-5 w-5" />
            Tải xuống ngay
          </>
        )}
      </button>
      <p className="mt-3 text-xs text-center text-gray-400">
        Miễn phí • Không cần đăng nhập
      </p>
    </div>
  );
}
