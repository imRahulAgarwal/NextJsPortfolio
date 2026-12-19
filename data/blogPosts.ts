import IBlogPost from "@/interfaces/BlogPost";

// Three posts from blog.rahulcoder.in, newest first. Titles and descriptions match the blog.
const blogPosts: IBlogPost[] = [
	{
		title: "Increase your development efficiency with GitHub Actions",
		path: "/setup-github-actions/",
		description:
			"Automate deployments with GitHub Actions and a self-hosted runner: the workflow file, runner setup, one common error, and deploys cut from 3 min to 30 s.",
		publishedOn: "2026-06-01",
	},
	{
		title: "Caching and Cache Busting",
		path: "/css-and-js-files-caching/",
		description:
			"How Nginx caching cut page load from 1.02 s to 388 ms on one site, and how cache busting makes browsers fetch CSS and JS files again when they change.",
		publishedOn: "2026-05-25",
	},
	{
		title: "Easy MERN Project Setup on AWS EC2 Instance",
		path: "/mern-project-setup/",
		description:
			"Deploy a MERN project on an AWS EC2 instance step by step: push to GitHub, launch Ubuntu, run the server with PM2 and serve it through Nginx.",
		publishedOn: "2025-09-25",
	},
];

export default blogPosts;
