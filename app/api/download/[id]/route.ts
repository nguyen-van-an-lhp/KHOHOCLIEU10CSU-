import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const materialId = params.id;

  // CRITICAL: We use a direct Supabase client with SERVICE_ROLE_KEY here.
  // This allows us to bypass RLS to increment the counter, even if the user is anonymous.
  // Ensure SUPABASE_SERVICE_ROLE_KEY is set in .env.local
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! // Fallback to Anon (might fail if RLS is strict)
  );

  try {
    // 1. Get the material first to check existence and get file_url
    const { data: material, error: fetchError } = await supabaseAdmin
      .from("materials")
      .select("file_url, download_count")
      .eq("id", materialId)
      .single();

    if (fetchError || !material) {
      return NextResponse.json(
        { error: "Material not found" },
        { status: 404 }
      );
    }

    // 2. Increment download count
    // Note: Concurrency issues might exist, but acceptable for this scale.
    // RPC 'increment_download' would be atomic, but this is simpler for now.
    const newCount = (material.download_count || 0) + 1;
    
    await supabaseAdmin
      .from("materials")
      .update({ download_count: newCount })
      .eq("id", materialId);

    // 3. Log the download (Optional, best effort)
    const ip = request.headers.get("x-forwarded-for") || "unknown";
    const userAgent = request.headers.get("user-agent") || "unknown";

    await supabaseAdmin.from("download_logs").insert({
      material_id: materialId,
      user_agent: userAgent,
      ip_hash: ip, // In prod, hash this IP for privacy
    });

    // 4. Return the file URL
    return NextResponse.json({ url: material.file_url });
  } catch (error) {
    console.error("Download API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
