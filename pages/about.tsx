import Head from "next/head";
import { aboutNarrative, profile } from "../data/siteContent";
import { InfoCard, PageHero, SectionBlock } from "../src/components/shared/SeniorBlocks/SeniorBlocks";
import siteStyles from "../styles/site.module.css";

const AboutPage = () => {
	return (
		<div className={siteStyles.page}>
			<Head>
				<title>About | Tobias Furtlehner</title>
			</Head>
			<PageHero
				kicker="About"
				title="Professional Narrative"
				description="Engineering mindset applied to data science: design systems that are useful, reliable, and maintainable."
			/>
			<SectionBlock title="Background">
				<div className={siteStyles.stack}>
					{aboutNarrative.map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
				</div>
			</SectionBlock>
			<SectionBlock title="Current Focus">
				<div className={siteStyles.gridTwo}>
					<InfoCard title="Where I create value">
						<ul className={siteStyles.list}>
							<li>End-to-end data and ML system ownership</li>
							<li>Forecasting and operational decision support</li>
							<li>Data platform architecture with strong delivery quality</li>
						</ul>
					</InfoCard>
					<InfoCard title="Location and language">
						<p>{profile.location}</p>
						<p>German (native), English (fluent, TOEFL 110/120)</p>
					</InfoCard>
				</div>
			</SectionBlock>
		</div>
	);
};

export default AboutPage;
