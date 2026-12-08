import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const webhookUrl = process.env.GOOGLE_DRIVE_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  try {
    const body = (await req.json()) as {
      base64?: string;
      mimeType?: string;
      fileName?: string;
    };

    if (!body.base64) {
      return NextResponse.json({ ok: false, error: "Data gambar kosong" }, { status: 400 });
    }

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        base64: body.base64,
        mimeType: body.mimeType || "image/jpeg",
        fileName: body.fileName || `grace-freddy-121226-${Date.now()}.jpg`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: `Google Drive webhook error (${res.status})` },
        { status: 502 }
      );
    }

    const data = await res.json().catch(() => ({ ok: true }));
    return NextResponse.json({ ok: true, ...data });
  } catch (err) {
    console.error("Upload Google Drive gagal:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal mengirim ke Google Drive" },
      { status: 500 }
    );
  }
}
