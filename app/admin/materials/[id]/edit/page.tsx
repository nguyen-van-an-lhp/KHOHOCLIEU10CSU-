import React from "react";
import { createClient } from "@/lib/supabase/server";
import MaterialForm from "@/components/admin/MaterialForm";
import { notFound } from "next/navigation";

interface EditPageProps {
  params: { id: string };
}

export default async function EditMaterialPage({ params }: EditPageProps) {
  const supabase = createClient();
  const { data: material } = await supabase
    .from("materials")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!material) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Chỉnh sửa tài liệu</h1>
      <MaterialForm initialData={material} />
    </div>
  );
}
