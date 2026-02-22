import Head from "next/head";
import { achievements, experienceItems } from "../data/siteContent";
import { InfoCard, PageHero, SectionBlock } from "../src/components/shared/SeniorBlocks/SeniorBlocks";
import siteStyles from "../styles/site.module.css";

const ExperiencePage = () => {
	return (
		<div className={siteStyles.page}>
			<Head>
				<title>Experience | Tobias Furtlehner</title>
			</Head>
			<PageHero
				kicker="Experience"
				title="Systems ownership across data and ML"
				description="Roles focused on delivering production platforms, decision systems, and measurable business outcomes."
			/>

			<SectionBlock title="Key Achievements">
				<ul className={siteStyles.list}>
					{achievements.map((item) => (
						<li key={item}>{item}</li>
					))}
				</ul>
			</SectionBlock>

			<SectionBlock title="Professional Experience">
				<div className={siteStyles.stack}>
					{experienceItems.map((item) => (
						<InfoCard key={`${item.org}-${item.role}`} title={`${item.role} - ${item.org}`} subtitle={item.period}>
							<div className={siteStyles.stack}>
								<p><strong>Problem:</strong> {item.problem}</p>
								<p><strong>System:</strong> {item.system}</p>
								<div className={siteStyles.inlineMeta}>
									{item.technologies.map((tech) => (
										<span key={tech} className={siteStyles.chip}>{tech}</span>
									))}
								</div>
								<ul className={siteStyles.list}>
									{item.impact.map((value) => (
										<li key={value}>{value}</li>
									))}
								</ul>
							</div>
						</InfoCard>
					))}
				</div>
			</SectionBlock>
		</div>
	);
};

export default ExperiencePage;
