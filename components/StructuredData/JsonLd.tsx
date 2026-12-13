// Renders a schema.org JSON-LD block. Data is static (no user input); "<" is escaped so the JSON
// can never close the script tag.
export default function JsonLd({ data }: { data: object }) {
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
		/>
	);
}
