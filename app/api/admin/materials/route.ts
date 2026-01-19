import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const supabase = createClient();
  
  // 1. Check Auth
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    
    // 2. Validate (Basic)
    if (!body.title || !body.file_url) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 3. Insert into DB
    const { data, error } = await supabase
      .from("materials")
      .insert([
        {
          title: body.title,
          slug: body.slug,
          subject: body.subject,
          type: body.type,
          tags: body.tags || [],
          description: body.description,
          file_url: body.file_url,
          file_name: body.file_name,
          file_type: body.file_type,
          file_size_bytes: body.file_size_bytes,
          visibility: body.visibility || "public",
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Create Material Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
