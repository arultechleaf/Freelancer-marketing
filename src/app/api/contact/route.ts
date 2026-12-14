import { NextResponse } from "next/server";
import { ContactController } from "@/controllers/contactController";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const result = ContactController.validate(body);
  if (!result.ok) return NextResponse.json({ errors: result.errors }, { status: 400 });
  await ContactController.submit(result.data);
  return NextResponse.json({ success: true });
}
