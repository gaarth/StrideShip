import { NextResponse } from "next/server";
import { Resend } from "resend";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim().slice(0, 120);
    const email = String(body?.email ?? "").trim();
    const firm = String(body?.firm ?? "").trim().slice(0, 120);
    const role = String(body?.role ?? "").trim().slice(0, 80);
    const hp = String(body?.website ?? "");

    // Honeypot: silently accept bots
    if (hp) return NextResponse.json({ success: true });

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) {
      return NextResponse.json({ success: false, error: "Enter a valid work email." }, { status: 400 });
    }

    const html = `<div style="font-family:sans-serif"><h2>New demo request</h2>${name ? `<p>Name: <b>${esc(name)}</b></p>` : ""}<p>Email: <b>${esc(email)}</b></p>${firm ? `<p>Firm: <b>${esc(firm)}</b></p>` : ""}${role ? `<p>Desk: <b>${esc(role)}</b></p>` : ""}<p style="color:#64748b;font-size:12px">Sent from the StrideShip website.</p></div>`;

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from: "StrideShip Website <onboarding@resend.dev>",
        to: ["siddhantvaidya70@gmail.com"],
        replyTo: email,
        subject: "New demo request",
        html,
      });
      if (error) throw new Error(error.message);
    } else {
      return NextResponse.json(
        { success: false, error: "The request form is unavailable. Please pick a time directly below." },
        { status: 503 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[demo-request]", err);
    return NextResponse.json({ success: false, error: "Something went wrong. Try again." }, { status: 500 });
  }
}
