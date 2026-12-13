import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { checkBotId } from "botid/server";
import { ContactSchema, HONEYPOT_FIELD } from "@/lib/contact";

// Visitor text goes into an HTML email, so it is escaped first: it can only ever show as plain text.
const escapeHtml = (value: string) =>
	value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// Keeps the subject line to one line of plain text.
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function POST(req: NextRequest) {
	// 1. Vercel BotID: the request must carry the proof that instrumentation-client.ts adds in a real
	//    browser. Scripts and loops calling this route directly fail here. (Always passes in `next dev`.)
	//    If BotID itself can't run (e.g. OIDC is off in the Vercel project), refuse rather than let
	//    unchecked requests through; the visitor is shown the "please email me" message.
	try {
		const verification = await checkBotId();
		if (verification.isBot) {
			return NextResponse.json({ success: false, error: "Access denied" }, { status: 403 });
		}
	} catch (error) {
		console.error("Contact form: BotID check failed", error);
		return NextResponse.json({ success: false, error: "Could not verify the request" }, { status: 503 });
	}

	let body: unknown;
	try {
		body = await req.json();
	} catch {
		return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
	}

	// 2. Honeypot: a person never sees this field, so it is only filled in by bots. Answer "success" so
	//    the bot doesn't learn it was caught, but send nothing.
	const honeypot = (body as Record<string, unknown> | null)?.[HONEYPOT_FIELD];
	if (typeof honeypot === "string" && honeypot.trim() !== "") {
		return NextResponse.json({ success: true });
	}

	// 3. Normal checks on the real fields.
	const parsed = ContactSchema.safeParse(body);
	if (!parsed.success) {
		return NextResponse.json({ success: false, error: "Invalid form data" }, { status: 400 });
	}

	const { firstName, lastName, email, phone, message } = parsed.data;
	const name = oneLine(`${firstName} ${lastName ?? ""}`);

	const transporter = nodemailer.createTransport({
		host: process.env.SMTP_HOST,
		port: Number(process.env.SMTP_PORT),
		auth: {
			user: process.env.SMTP_USER,
			pass: process.env.SMTP_PASS,
		},
	});

	const text = [
		"New message from the portfolio contact form (rahulcoder.in).",
		"",
		`Name: ${name}`,
		`Email: ${email}`,
		`Phone: ${phone || "-"}`,
		"",
		"Message:",
		message,
		"",
		"Press Reply to answer: it goes to the sender's email address.",
	].join("\n");

	const row = (label: string, value: string) =>
		`<tr><td style="padding:6px 12px 6px 0;color:#8750f7;font-weight:bold;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:6px 0;color:#111111">${value}</td></tr>`;

	const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f4f4f6;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#111111">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e4e4e7">
      <div style="background:#8750f7;color:#ffffff;padding:20px 24px;font-size:18px;font-weight:bold">New message from your portfolio</div>
      <div style="padding:20px 24px">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0">
          ${row("Name", escapeHtml(name))}
          ${row("Email", escapeHtml(email))}
          ${row("Phone", escapeHtml(phone || "-"))}
        </table>
        <p style="margin:20px 0 6px;color:#8750f7;font-weight:bold">Message</p>
        <div style="white-space:pre-wrap;background:#f4f4f6;border-radius:6px;padding:12px 14px">${escapeHtml(message)}</div>
        <p style="margin:20px 0 0;color:#555555;font-size:13px">Press Reply to answer: it goes to the sender's email address.</p>
      </div>
    </div>
  </body>
</html>`;

	try {
		// Only ever to the site owner. The visitor's address is used as Reply-To, never as a recipient,
		// so the form can't be used to send email to other people.
		await transporter.sendMail({
			from: `Portfolio contact form <${process.env.MY_EMAIL}>`,
			to: process.env.MY_EMAIL,
			replyTo: { name, address: email },
			subject: oneLine(`Portfolio message from ${name}`),
			text,
			html,
		});
	} catch (error) {
		console.error("Contact form: sending failed", error);
		return NextResponse.json({ success: false, error: "Could not send the message" }, { status: 500 });
	}

	return NextResponse.json({ success: true });
}
