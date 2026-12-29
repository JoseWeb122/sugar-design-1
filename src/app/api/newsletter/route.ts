import { NextResponse } from "next/server";
import { addSubscriber } from "@/lib/catalog";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      phone?: string;
      smsConsent?: boolean;
      source?: string;
    };
    const email = (body.email ?? "").trim();
    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json({ ok: false, message: "Please enter a valid email address." }, { status: 400 });
    }

    await addSubscriber({
      email,
      phone: body.phone,
      smsConsent: Boolean(body.smsConsent),
      source: body.source ?? "newsletter",
    });

    return NextResponse.json({
      ok: true,
      message: "Watch your inbox for first access to new arrivals and seasonal favorites.",
    });
  } catch {
    return NextResponse.json({ ok: false, message: "Something went wrong. Please try again." }, { status: 500 });
  }
}
