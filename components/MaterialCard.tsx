import React from "react";
import Link from "next/link";
import { FileText, Download } from "lucide-react";
import { formatBytes, formatDate, SUBJECT_LABELS, TYPE_LABELS } from "@/lib/utils";

// Define the shape based on the DB schema
export interface Material {
  id: string;
  title: string;
  slug: string;
  subject: string;
  type: string;
  file_type: string | null;
  file_size_bytes: number | null;
  published_at: string;
}

interface MaterialCardProps {
  material: Material;
}

const MaterialCard: React.FC<MaterialCardProps> = ({ material }) => {
  // Determine icon and color based on subject
  const getSubjectStyle = (subject: string) => {
    switch (subject) {
      case "math":
        return "bg-blue-100 text-blue-600";
      case "english":
        return "bg-purple-100 text-purple-600";
      case "history":
        return "bg-orange-100 text-orange-600";
      case "physics":
        return "bg-cyan-100 text-cyan-600";
      case "chemistry":
        return "bg-emerald-100 text-emerald-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getBadgeStyle = (type: string) => {
    return type === "theory"
      ? "bg-green-100 text-green-700 border-green-200"
      : "bg-amber-100 text-amber-700 border-amber-200";
  };

  return (
    <div className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-primary-200 transition-all duration-300 flex flex-col overflow-hidden h-full">
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className={`p-2.5 rounded-xl ${getSubjectStyle(material.subject)} transition-transform group-hover:scale-110 duration-300`}>
            <FileText className="h-6 w-6" />
          </div>
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wide border ${getBadgeStyle(
              material.type
            )}`}
          >
            {TYPE_LABELS[material.type] || material.type}
          </span>
        </div>
        
        <Link href={`/materials/${material.slug}`} className="block mb-2">
          <h3
            className="text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-primary-600 transition-colors"
            title={material.title}
          >
            {material.title}
          </h3>
        </Link>

        <div className="mt-auto pt-4 flex items-center text-xs text-gray-500 font-medium space-x-2">
          <span className="uppercase bg-gray-100 px-2 py-0.5 rounded text-gray-600">
            {material.file_type || "PDF"}
          </span>
          <span>•</span>
          <span>{formatBytes(material.file_size_bytes || 0)}</span>
          <span>•</span>
          <span>{SUBJECT_LABELS[material.subject] || material.subject}</span>
        </div>
      </div>

      <div className="bg-gray-50/50 px-5 py-3 border-t border-gray-100 flex justify-between items-center">
        <span className="text-xs text-gray-400 font-medium">
          {formatDate(material.published_at)}
        </span>
        <Link
           href={`/materials/${material.slug}`}
           className="text-gray-400 hover:text-primary-600 hover:bg-white hover:shadow-sm p-1.5 rounded-lg transition-all"
           title="Xem chi tiết"
        >
          <Download className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};

export default MaterialCard;
