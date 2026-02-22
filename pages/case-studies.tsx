import Head from "next/head";
import { caseStudies } from "../data/siteContent";
import { PageHero, SectionBlock } from "../src/components/shared/SeniorBlocks/SeniorBlocks";
import siteStyles from "../styles/site.module.css";
import caseStyles from "../styles/caseStudies.module.css";

const caseVisuals: Record<string, { image: string; blurb: string; highlights: string[] }> = {
	"WolfStats - Football Market Value Prediction": {
		image: "https://tobiasfurtlehner.com/images/simple_track_1.png",
		blurb: "Decision support for football scouting with market value prediction and analytical insights.",
		highlights: ["Analytics web app for coaching staff", "Highlighted at TDWI 2025"]
	},
	"Parking Prediction ML System": {
		image: "https://tobiasfurtlehner.com/images/data.png",
		blurb: "A production forecasting pipeline for parking occupancy with full operational lifecycle ownership.",
		highlights: ["Time-series forecasting", "Deployment + monitoring in production"]
	},
	"Relaxing Garden - AR/CV Biofeedback Experience": {
		image: "https://tobiasfurtlehner.com/images/plant_care.png",
		blurb: "Mixed-reality biofeedback experience translating HR/HRV into calming, adaptive visuals.",
		highlights: ["Flask + Unity real-time flow", "SensAI Hack 2025 runner-up"]
	},
	"Real-time Analytics Application": {
		image: "https://tobiasfurtlehner.com/images/system_design.png",
		blurb: "Real-time analytics for sales and purchasing teams to evaluate performance and forecast scenarios.",
		highlights: ["Cross-department data integration", "Faster business decisions"]
	}
};

const CaseStudiesPage = () => {
	return (
		<div className={siteStyles.page}>
			<Head>
				<title>Case Studies | Tobias Furtlehner</title>
			</Head>
			<PageHero
				kicker="Case Studies"
				title="Selected Systems and Outcomes"
				description="A concise view of the systems I built, how they were deployed, and the impact they delivered."
			/>

			<SectionBlock title="Selected Case Studies">
				<div className={caseStyles.list}>
					{caseStudies.map((item, idx) => {
						const visual = caseVisuals[item.title];
						return (
							<article
								key={item.title}
								className={`${caseStyles.caseRow} ${idx % 2 ? caseStyles.reverse : ""}`}
							>
								<div className={caseStyles.copyBlock}>
									<h3>{item.title}</h3>
									<p className={caseStyles.blurb}>{visual?.blurb ?? item.context}</p>
									<ul>
										{(visual?.highlights ?? [item.deployment, item.outcome]).map((entry) => (
											<li key={entry}>{entry}</li>
										))}
									</ul>
									<div className={caseStyles.metaRow}>
										<span>{item.outcome}</span>
										{item.sourceUrl && (
											<a href={item.sourceUrl} target="_blank" rel="noreferrer">
												View Project
											</a>
										)}
									</div>
								</div>
								<div
									className={caseStyles.imageBlock}
									role="img"
									aria-label={`${item.title} visual`}
									style={{ backgroundImage: `url("${visual?.image}")` }}
								/>
							</article>
						);
					})}
				</div>
			</SectionBlock>
		</div>
	);
};

export default CaseStudiesPage;
