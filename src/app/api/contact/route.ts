import { NextResponse } from "next/server";
import { addContactMessage } from "@/lib/catalog";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || !EMAIL_PATTERN.test(email) || message.length < 5) {
      return NextResponse.json(
        { ok: false, message: "Please add your name, a valid email and a short message." },
        { status: 400 },
      );
    }

    await addContactMessage({ name, email, subject: body.subject ?? null, message });

    return NextResponse.json({ ok: true, message: "Message received." });
  } catch {
    return NextResponse.json({ ok: false, message: "Something went wrong. Please try again." }, { status: 500 });
  }
}
