import React from "react";
import Experience from "../Experience/Experience";
import Education from "../Education/Education";

const Career = () => {
	return (
		<section id="experience" className="py-16 md:py-[120px] bg-black-1">
			<div className="custom-container">
				<div className="flex flex-col gap-y-14 md:gap-y-20 sm:mx-3">
					<div className="w-full">
						<Experience />
					</div>
					<div className="w-full">
						<Education />
					</div>
				</div>
			</div>
		</section>
	);
};

export default Career;
