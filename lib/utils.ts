import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBytes(bytes: number, decimals = 1) {
  if (!bytes) return "0 B";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export const SUBJECT_LABELS: Record<string, string> = {
  math: "Toán",
  english: "Tiếng Anh",
  history: "Lịch Sử",
  physics: "Vật Lý",
  chemistry: "Hóa Học",
  other: "Khác",
};

export const TYPE_LABELS: Record<string, string> = {
  theory: "Lý thuyết",
  exercise: "Bài tập",
};
