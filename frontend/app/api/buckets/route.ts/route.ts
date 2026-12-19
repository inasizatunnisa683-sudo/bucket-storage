import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase-server';

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.storage.listBuckets();
    if (error) return NextResponse.json({ message: error.message }, { status: 500 });
    return NextResponse.json(
      (data ?? []).map((b) => ({
        name: b.name,
        description: '',
        createdAt: b.created_at ?? '',
        fileCount: 0,
        folderCount: 0,
        totalSize: 0,
        public: Boolean(b.public),
      })),
    );
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name } = await req.json();
    if (!name) return NextResponse.json({ message: 'Nama bucket wajib diisi.' }, { status: 400 });
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.storage.createBucket(name, { public: true });
    if (error) return NextResponse.json({ message: error.message }, { status: 400 });
    return NextResponse.json({
      name,
      description: '',
      createdAt: new Date().toISOString(),
      fileCount: 0,
      folderCount: 0,
      totalSize: 0,
      public: true,
    });
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 500 });
  }
}
