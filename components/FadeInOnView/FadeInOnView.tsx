import type { ReactNode } from "react";

interface Props {
	children: ReactNode;
	className?: string;
}

// Scroll reveal done in CSS only (see `.reveal` in app/globals.css). The server HTML carries no inline
// opacity:0, so crawlers, no-JS visitors and link previews always get the full, visible text.
export default function FadeInOnView({ children, className = "" }: Props) {
	return <div className={`reveal ${className}`.trim()}>{children}</div>;
}
