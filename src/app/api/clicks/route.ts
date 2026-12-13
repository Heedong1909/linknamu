import { NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";
import { profile } from "@/data/profile";

export const dynamic = "force-dynamic";

const DB_NAME = process.env.MONGODB_DB ?? "linknamu";
const validIds = new Set(profile.links.map((l) => l.id));

async function getCollection() {
  const clientPromise = getMongoClient();
  if (!clientPromise) return null;
  const client = await clientPromise;
  return client.db(DB_NAME).collection<{ _id: string; count: number }>("clicks");
}

// 링크별 클릭 수 조회
export async function GET() {
  try {
    const col = await getCollection();
    if (!col) return NextResponse.json({ enabled: false, counts: {} });

    const docs = await col.find().toArray();
    const counts = Object.fromEntries(docs.map((d) => [d._id, d.count]));
    return NextResponse.json({ enabled: true, counts });
  } catch (err) {
    console.error("[clicks] 조회 실패", err);
    return NextResponse.json({ error: "db error" }, { status: 500 });
  }
}

// 링크 클릭 1회 기록: { "id": "github" }
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const id = body?.id;
  if (typeof id !== "string" || !validIds.has(id)) {
    return NextResponse.json({ error: "invalid link id" }, { status: 400 });
  }

  try {
    const col = await getCollection();
    if (!col) return NextResponse.json({ enabled: false });

    await col.updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
    return NextResponse.json({ enabled: true });
  } catch (err) {
    console.error("[clicks] 기록 실패", err);
    return NextResponse.json({ error: "db error" }, { status: 500 });
  }
}
