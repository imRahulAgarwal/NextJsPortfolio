import { ArrowUpRight } from "lucide-react";
import FadeInOnView from "@/components/FadeInOnView/FadeInOnView";
import blogPosts from "@/data/blogPosts";
import { BLOG_URL } from "@/lib/site";
import styles from "./Writing.module.css";

// The dates are calendar days, so they are formatted in UTC to show the same day everywhere.
const DATE_FORMATTER = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" });

const Writing = () => {
	return (
		<section className="py-16 md:py-[120px] bg-black-1" id="writing">
			<div className="custom-container">
				<div className="sm:mx-3">
					<div className="section-header">
						<FadeInOnView>
							<h2 className="section-header-title">Writing</h2>
							<p>Notes on deploying, caching and automating the platforms I build.</p>
						</FadeInOnView>
					</div>

					<ul className={styles.posts}>
						{blogPosts.map((post) => (
							<li key={post.path}>
								<FadeInOnView className="h-full">
									<a
										href={`${BLOG_URL}${post.path}`}
										target="_blank"
										rel="noopener noreferrer"
										className={styles.post}>
										<time dateTime={post.publishedOn} className="text-grey-1 text-xs mb-2">
											{DATE_FORMATTER.format(new Date(post.publishedOn))}
										</time>
										<span className="text-white font-semibold mb-3">{post.title}</span>
										<span className="text-grey-1 text-sm leading-relaxed">{post.description}</span>
									</a>
								</FadeInOnView>
							</li>
						))}
					</ul>

					<div className="text-center">
						<a href={BLOG_URL} target="_blank" rel="noopener noreferrer" className={styles.allPosts}>
							All posts on blog.rahulcoder.in
							<ArrowUpRight size={16} aria-hidden="true" />
						</a>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Writing;
