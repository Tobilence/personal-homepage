import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { impactHighlights, expertiseAreas, caseStudies, profile } from '../data/siteContent'
import { InfoCard, PageHero, SectionBlock } from '../src/components/shared/SeniorBlocks/SeniorBlocks'
import siteStyles from '../styles/site.module.css'
import homeStyles from '../styles/homepage.module.css'

const Home: NextPage = () => {
	return (
		<div className={siteStyles.page}>
			<Head>
				<title>Tobias Furtlehner</title>
				<meta
					name="description"
					content="Data Scientist building scalable data platforms and production ML systems."
				/>
			</Head>
			<div className={homeStyles.heroLayout}>
				<PageHero
					className={homeStyles.homeHero}
					kicker={profile.title}
					title={profile.name}
					description={profile.positioning}
					actions={
						<div className={siteStyles.buttonRow}>
							<Link className={siteStyles.buttonPrimary} href="/experience">View Experience</Link>
							<a className={siteStyles.buttonSecondary} href={profile.links.resume} target="_blank" rel="noreferrer">Resume</a>
							<a className={siteStyles.buttonSecondary} href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
							<Link className={siteStyles.buttonSecondary} href="/contact">Contact</Link>
						</div>
					}
				/>
				<div className={homeStyles.heroImageWrap}>
					<div
						className={homeStyles.heroImage}
						role="img"
						aria-label="Portrait of Tobias Furtlehner"
						style={{ backgroundImage: "url('https://tobiasfurtlehner.com/images/landing_page.png')" }}
					/>
				</div>
			</div>

			<SectionBlock title="Impact Highlights">
				<ul className={siteStyles.list}>
					{impactHighlights.map((highlight) => (
						<li key={highlight}>{highlight}</li>
					))}
				</ul>
			</SectionBlock>

			<SectionBlock title="Expertise Areas" description="A hybrid profile across data, ML operations, and software engineering.">
				<div className={siteStyles.gridFour}>
					{expertiseAreas.map((area) => (
						<InfoCard key={area.title} title={area.title}>
							<p>{area.description}</p>
						</InfoCard>
					))}
				</div>
			</SectionBlock>

			<SectionBlock title="Selected Work" description="Focused case studies demonstrating system design and measurable outcomes.">
				<div className={siteStyles.gridThree}>
					{caseStudies.slice(0, 3).map((caseStudy) => (
						<InfoCard key={caseStudy.title} title={caseStudy.title}>
							<p>{caseStudy.outcome}</p>
						</InfoCard>
					))}
				</div>
				<div className={siteStyles.buttonRow} style={{ marginTop: "1rem" }}>
					<Link className={siteStyles.buttonPrimary} href="/case-studies">Explore Case Studies</Link>
				</div>
			</SectionBlock>
		</div>
	)
}

export default Home
