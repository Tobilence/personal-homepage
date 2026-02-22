import Link from "next/link";
import styles from "./Footer.module.css";
import { SlSocialGithub, SlSocialLinkedin } from "react-icons/sl";

const Footer = () => {
	return (
		<footer className={styles.wrapper}>
			<div className={styles.inner}>
				<p className={styles.copy}>Tobias Furtlehner - Data Scientist</p>
				<div className={styles.links}>
					<Link href="/contact">Contact</Link>
					<a href="https://www.linkedin.com/in/tobias-furtlehner-193591180/" target="_blank" rel="noreferrer">
						LinkedIn
					</a>
					<a href="https://github.com/Tobilence" target="_blank" rel="noreferrer">
						GitHub
					</a>
				</div>
				<div className={styles.icons}>
					<a href="https://www.linkedin.com/in/tobias-furtlehner-193591180/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
						<SlSocialLinkedin className={styles.icon} />
					</a>
					<a href="https://github.com/Tobilence" target="_blank" rel="noreferrer" aria-label="GitHub">
						<SlSocialGithub className={styles.icon} />
					</a>
				</div>
			</div>
		</footer>
	);
};

export default Footer;