import Link from "next/link";
import { useRouter } from "next/router";
import styles from "./Header.module.css";

const navItems = [
	{ href: "/", label: "Home" },
	{ href: "/experience", label: "Experience" },
	{ href: "/case-studies", label: "Case Studies" },
	{ href: "/about", label: "About" },
	{ href: "/contact", label: "Contact" }
];

const Header = () => {
	const router = useRouter();

	return (
		<header className={styles.wrapper}>
			<div className={styles.inner}>
				<Link href="/" className={styles.brand}>
					Tobias Furtlehner
				</Link>
				<nav className={styles.nav} aria-label="Main navigation">
					{navItems.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className={`${styles.navLink} ${router.pathname === item.href ? styles.active : ""}`}
						>
							{item.label}
						</Link>
					))}
				</nav>
			</div>
		</header>
	);
};

export default Header;