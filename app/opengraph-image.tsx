import { ImageResponse } from "next/og";

// Link-preview card (LinkedIn, WhatsApp, Slack, email, X), rendered by Next.js as a 1200x630 PNG.
export const alt = "Rahul Agarwal, Full Stack Engineer: Node.js, React, Next.js, MongoDB, AWS";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stack = ["Node.js", "Express", "React", "Next.js", "MongoDB", "AWS"];

export default function OpengraphImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					padding: "80px",
					background: "linear-gradient(135deg, #0f0715 0%, #2a1454 100%)",
					color: "#ffffff",
					fontFamily: "sans-serif",
				}}>
				<div style={{ fontSize: 40, color: "#b79cff", marginBottom: 16 }}>Rahul Agarwal</div>
				<div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.1, marginBottom: 28 }}>Full Stack Engineer</div>
				<div style={{ fontSize: 32, color: "#d4d4d8", marginBottom: 44 }}>
					Multi-tenant B2B platforms in production · Open to remote roles
				</div>
				<div style={{ display: "flex", gap: 16 }}>
					{stack.map((tech) => (
						<div
							key={tech}
							style={{
								fontSize: 26,
								padding: "10px 22px",
								borderRadius: 999,
								border: "2px solid #8750f7",
								color: "#ffffff",
							}}>
							{tech}
						</div>
					))}
				</div>
				<div style={{ position: "absolute", right: 80, bottom: 60, fontSize: 28, color: "#b79cff" }}>
					rahulcoder.in
				</div>
			</div>
		),
		size,
	);
}
