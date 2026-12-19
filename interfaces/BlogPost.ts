interface IBlogPost {
	title: string;
	/** Path on the blog, with the trailing slash the blog uses (for example "/setup-github-actions/"). */
	path: string;
	description: string;
	/** First publish date on the blog, YYYY-MM-DD. */
	publishedOn: string;
}

export default IBlogPost;
