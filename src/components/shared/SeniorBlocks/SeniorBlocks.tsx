import { ReactNode } from "react";
import styles from "./SeniorBlocks.module.css";

interface PageHeroProps {
	kicker: string;
	title: string;
	description: string;
	actions?: ReactNode;
	className?: string;
}

interface SectionBlockProps {
	title: string;
	description?: string;
	children: ReactNode;
	id?: string;
}

interface InfoCardProps {
	title: string;
	children: ReactNode;
	subtitle?: string;
	id?: string;
}

export const PageHero = ({ kicker, title, description, actions, className }: PageHeroProps) => {
	return (
		<section className={`${styles.hero} ${className ?? ""}`}>
			<p className={styles.kicker}>{kicker}</p>
			<h1 className={styles.heroTitle}>{title}</h1>
			<p className={styles.heroDescription}>{description}</p>
			{actions && <div className={styles.actions}>{actions}</div>}
		</section>
	);
};

export const SectionBlock = ({ title, description, children, id }: SectionBlockProps) => {
	return (
		<section id={id} className={styles.section}>
			<div className={styles.sectionHeader}>
				<h2>{title}</h2>
				{description && <p>{description}</p>}
			</div>
			{children}
		</section>
	);
};

export const InfoCard = ({ title, children, subtitle, id }: InfoCardProps) => {
	return (
		<article id={id} className={styles.card}>
			<div className={styles.cardHeader}>
				<h3>{title}</h3>
				{subtitle && <p className={styles.subtitle}>{subtitle}</p>}
			</div>
			{children}
		</article>
	);
};
