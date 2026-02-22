import Head from "next/head";
import { profile } from "../data/siteContent";
import { PageHero, SectionBlock } from "../src/components/shared/SeniorBlocks/SeniorBlocks";
import siteStyles from "../styles/site.module.css";

const ContactPage = () => {
	return (
		<div className={siteStyles.page}>
			<Head>
				<title>Contact | Tobias Furtlehner</title>
			</Head>
			<PageHero
				kicker="Contact"
				title="Let's discuss your data challenges"
				description="If you are hiring for data scientist or data engineering work, I am happy to connect."
			/>
			<SectionBlock title="Get in Touch">
				<div className={siteStyles.gridTwo}>
					<a className={siteStyles.contactAction} href={`mailto:${profile.email}`}>
						<strong>Email</strong>
						<p>{profile.email}</p>
					</a>
					<a className={siteStyles.contactAction} href={profile.links.linkedin} target="_blank" rel="noreferrer">
						<strong>LinkedIn</strong>
						<p>Connect professionally</p>
					</a>
					<a className={siteStyles.contactAction} href={profile.links.github} target="_blank" rel="noreferrer">
						<strong>GitHub</strong>
						<p>View repositories and implementation style</p>
					</a>
					<a className={siteStyles.contactAction} href={profile.links.resume} target="_blank" rel="noreferrer">
						<strong>Resume</strong>
						<p>Download CV as PDF</p>
					</a>
				</div>
				<p className={siteStyles.smallText} style={{ marginTop: "1rem" }}>{profile.availability}</p>
			</SectionBlock>
		</div>
	);
};

export default ContactPage;
