import IPortfolioItem, { IEarlierProject } from "@/interfaces/Portfolio";

// Public text. Client names and industries are never shown. Points are the resume bullets word for word
// (plan/01-resume.md); numbers are used for the Mystery Shopping platform only. **text** = bold keyword.
const portfolioItems: IPortfolioItem[] = [
	{
		slug: "mystery-shopping-audit-platform",
		projectName: "Mystery Shopping and Audit Management System",
		client: "One client",
		points: [
			"Live platform where brands audit their stores through mystery shoppers, used by **10 companies, 20 brands and 260 stores** with **210 active shoppers**; in active development.",
			"Built **5 portals** on one codebase (operations team, client companies, stores, partner agencies, shoppers) with **permission-based custom roles**; each company sees only its own data.",
			"Built a **survey builder** (scored options, photo, audio and video rules) running **30 forms across 60 campaigns**, with **location-based allocation** of audits to shoppers and agencies.",
			"Designed **question-by-question QA**: reviewers return only the answers that need fixing and shoppers redo just those; agency audits go through **two-stage review**.",
			"Automated **Cashfree payouts** after audit approval, using **idempotency keys**, atomic status updates and a **signature-verified webhook** to prevent double payments.",
			"Built **8 client report types** (web, PDF, Excel) and a **reporting engine** with tables, charts and an **India state heat map**.",
		],
		techStack: [
			"Node.js",
			"Express",
			"MongoDB (replica set)",
			"Nunjucks",
			"Tailwind CSS",
			"Bootstrap",
			"Cashfree Payouts",
			"AWS EC2",
			"Ubuntu",
			"Nginx",
			"PM2",
			"Certbot SSL",
			"GitHub Actions",
			"MEGA S4 (S3-compatible storage)",
		],
		role: "Sole engineer",
		projectStatus: "liveActiveDevelopment",
	},
	{
		slug: "learning-management-system",
		projectName: "Learning Management System (LMS)",
		client: "One client",
		points: [
			"Live platform, with ongoing support, where companies **train and assess their staff**.",
			"Built **course authoring** (text and media lessons) with **direct browser-to-storage uploads** via **presigned URLs**, so large videos never pass through the server.",
			"Enforced **minimum study time**: each lesson unlocks only after the previous one is done, checked on the server, not just the page; video and audio **resume where the learner stopped**.",
			"Built **randomised, timed tests** from question banks with **attempt limits**; using up all attempts resets the topic for re-study.",
			"Generated **QR-verifiable PDF certificates** in a **worker-thread pool**, so certificate generation never blocks the web server.",
		],
		techStack: [
			"Node.js",
			"Express",
			"MongoDB",
			"Nunjucks",
			"Bootstrap",
			"PDFKit",
			"Worker threads",
			"AWS EC2",
			"Ubuntu",
			"Nginx",
			"PM2",
			"Certbot SSL",
			"GitHub Actions",
			"MEGA S4 (S3-compatible storage)",
		],
		role: "Sole engineer",
		projectStatus: "liveOngoingSupport",
	},
	{
		slug: "checklist-management-system",
		projectName: "Checklist Management System",
		client: "One client",
		points: [
			"Live platform, with ongoing support, where multi-store companies run **routine store checks**, filled by staff on their phones with **supporting media as proof**.",
			"Built **checklist scheduling**: each checklist opens for filling on a daily, weekly, monthly or custom-date schedule, inside a **time window that can cross midnight**, with store-level timings and **holiday blocking**.",
			"Built **review and handover**: supervisors and managers **approve or reject every answer**, rejected answers are flagged at the next filling, and staff can **delegate a day's checklist** to a colleague.",
			"Made **missed checklists visible** with an idempotent **scheduled job** and status calculated at read time, feeding **drill-down compliance dashboards**.",
			"When that job stopped in production, wrote an **idempotent backfill script** that rebuilt the missing records and produced a per-company report.",
		],
		techStack: [
			"Node.js",
			"Express",
			"MongoDB",
			"Nunjucks",
			"Bootstrap",
			"AWS EC2",
			"Ubuntu",
			"Nginx",
			"PM2",
			"Certbot SSL",
			"GitHub Actions",
			"MEGA S4 (S3-compatible storage)",
		],
		role: "Sole engineer",
		projectStatus: "liveOngoingSupport",
	},
	{
		slug: "ecommerce-platform",
		projectName: "E-commerce Platform, Jewellery Brand",
		client: "Jewellery brand",
		points: [
			"Custom online store and **role-based admin panel** for a jewellery brand, built from scratch; deployed, pre-launch.",
			"Built **rule-based discounts** that combine store-wide, product and variant discounts automatically.",
			"Built **real-time stock reservation** at checkout, released automatically if payment isn't completed, to **prevent overselling**.",
			"Integrated **Razorpay**: each successful payment generates a **PDF invoice**, stored in **AWS S3** and emailed to the customer.",
		],
		techStack: [
			"Node.js",
			"Express",
			"MongoDB",
			"Nunjucks",
			"Tailwind CSS",
			"Razorpay",
			"Google sign-in",
			"AWS EC2",
			"AWS S3",
			"Ubuntu",
			"Nginx",
			"PM2",
			"Certbot SSL",
			"GitHub Actions",
		],
		role: "Sole engineer",
		projectStatus: "deployedPreLaunch",
	},
];

// Facts from plan/00-common.md §5 ("Earlier client work"). No client names.
export const earlierWork: IEarlierProject[] = [
	{
		name: "Event ticketing platform",
		points: ["Generated a **unique QR code for every ticket**.", "Built **gate-scan entry** to check tickets at the venue."],
	},
	{
		name: "Organic-products online store",
		points: ["Built the **storefront and admin panel**.", "Added customer login by **WhatsApp OTP**."],
	},
	{
		name: "Clinic website with appointment booking",
		points: [
			"Built an **informational website** for the clinic.",
			"Built **doctor-appointment booking** by date and time slot, with **email confirmations**.",
		],
		techStack: ["Node.js", "Express", "MongoDB", "EJS"],
	},
	{
		name: "Telecom 5G campaign microsite",
		points: [
			"Users take a photo and the site **places it inside the campaign frame**.",
			"Users **download the finished image**.",
		],
	},
];

export default portfolioItems;
