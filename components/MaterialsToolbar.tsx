"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

// Filter configuration
const SUBJECTS = [
  { label: "Toán", value: "math" },
  { label: "Tiếng Anh", value: "english" },
  { label: "Lịch Sử", value: "history" },
  { label: "Vật Lý", value: "physics" },
  { label: "Hóa Học", value: "chemistry" },
];

const TYPES = [
  { label: "Lý thuyết", value: "theory" },
  { label: "Bài tập", value: "exercise" },
];

export default function MaterialsToolbar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Local state for immediate UI feedback
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");

  // Update local state if URL changes externally
  useEffect(() => {
    setSearchTerm(searchParams.get("q") || "");
  }, [searchParams]);

  // Handle Search Debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      const currentQ = searchParams.get("q") || "";
      if (searchTerm !== currentQ) {
        updateParam("q", searchTerm);
      }
    }, 500);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    // Reset page to 1 on filter change
    if (key !== "page") {
      params.delete("page");
    }
    router.push(`/materials?${params.toString()}`);
  };

  const currentSubject = searchParams.get("subject");
  const currentType = searchParams.get("type");

  const isAllSelected = !currentSubject && !currentType;

  return (
    <div className="space-y-4 mb-8">
      {/* Search Bar */}
      <div className="relative max-w-2xl">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm shadow-sm"
          placeholder="Tìm kiếm theo tên bài học, môn học hoặc từ khóa..."
        />
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {/* 'All' Chip */}
        <button
          onClick={() => {
            const params = new URLSearchParams();
            router.push(`/materials`);
          }}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-colors border",
            isAllSelected
              ? "bg-gray-900 text-white border-gray-900"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
          )}
        >
          Tất cả
        </button>

        {/* Subjects */}
        {SUBJECTS.map((sub) => (
          <button
            key={sub.value}
            onClick={() => updateParam("subject", currentSubject === sub.value ? null : sub.value)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors border",
              currentSubject === sub.value
                ? "bg-primary-600 text-white border-primary-600"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
            )}
          >
            {sub.label}
          </button>
        ))}

        {/* Separator or just continue list? Mock shows them together. Let's distinct slightly via logic but visually similar. */}
        {TYPES.map((type) => (
          <button
            key={type.value}
            onClick={() => updateParam("type", currentType === type.value ? null : type.value)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors border",
              currentType === type.value
                ? "bg-orange-500 text-white border-orange-500"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
            )}
          >
            {type.label}
          </button>
        ))}
      </div>
    </div>
  );
}
