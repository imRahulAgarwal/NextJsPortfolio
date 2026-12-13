import FadeInOnView from "@/components/FadeInOnView/FadeInOnView";

export interface ITimelineItem {
	period: string;
	title: string;
	subtitle: string;
	summary?: string;
}

// Vertical timeline, newest first: dates on the left (above the card on phones), a rail with one dot per
// entry, and the card on the right, so the order reads top to bottom at a glance.
const Timeline = ({ items }: { items: ITimelineItem[] }) => (
	<ol className="w-full">
		{items.map((item, index) => (
			<li key={`${item.period}-${item.title}`} className="flex">
				<div className="hidden md:block w-60 shrink-0 pr-8 pt-5 text-right whitespace-nowrap font-extrabold text-primary">
					{item.period}
				</div>
				<div
					className={`relative flex-1 min-w-0 pl-6 sm:pl-8 border-l-2 border-primary/30 ${index === items.length - 1 ? "pb-0" : "pb-8"}`}>
					<span
						aria-hidden="true"
						className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20"
					/>
					<FadeInOnView>
						<div className="flex flex-col gap-y-2 p-4 sm:p-5 bg-accent-2 rounded-2xl border border-grey-2 transition-colors duration-300 hover:border-primary">
							<p className="md:hidden font-extrabold text-primary">{item.period}</p>
							<h3 className="text-xl sm:text-2xl">{item.title}</h3>
							<p>{item.subtitle}</p>
							{item.summary && <p className="text-grey-1">{item.summary}</p>}
						</div>
					</FadeInOnView>
				</div>
			</li>
		))}
	</ol>
);

export default Timeline;
