import { Fragment } from "react";

// Renders a plain string where **text** marks a bold keyword (same style as the resume bullets).
const RichText = ({ text }: { text: string }) => (
	<>
		{text.split("**").map((part, i) =>
			i % 2 === 1 ? (
				<strong key={i} className="font-semibold text-white">
					{part}
				</strong>
			) : (
				<Fragment key={i}>{part}</Fragment>
			),
		)}
	</>
);

export default RichText;
