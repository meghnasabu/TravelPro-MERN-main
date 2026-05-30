import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
    };

    const isActive = (path) => location.pathname === path;

    const navLinks = [
        { to: "/", label: "Home" },
        { to: "/destinations", label: "Destinations" },
        { to: "/packages", label: "Packages" },
        { to: "/blogs", label: "Journal" },
    ];

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
            <div className={styles.navContainer}>
                <Link to="/" className={styles.logo}>
                    <div className={styles.logoMark}>
                        <span>H</span>
                    </div>

                    <div className={styles.logoText}>
                        <span className={styles.logoName}>Horizons</span>
                        <span className={styles.logoSub}>Travel Collective</span>
                    </div>
                </Link>

                <div className={`${styles.navLinks} ${isMenuOpen ? styles.open : ""}`}>
                    {navLinks.map(({ to, label }) => (
                        <Link
                            key={to}
                            to={to}
                            className={`${styles.link} ${isActive(to) ? styles.activeLink : ""}`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <span className={styles.linkContent}>
                                <span>{label}</span>
                                <span className={styles.linkDot}></span>
                            </span>
                        </Link>
                    ))}
                </div>

                <div className={styles.authLinks}>
                    <span className={styles.authDivider}></span>

                    <Link
                        to="/UserRegistration"
                        className={styles.registerLink}
                    >
                        Join
                    </Link>

                    <Link
                        to="/Login"
                        className={styles.loginLink}
                    >
                        <span className={styles.loginInner}>
                            Sign In
                            <i className={styles.loginArrow}>→</i>
                        </span>
                    </Link>
                </div>

                <button
                    type="button"
                    className={`${styles.hamburger} ${isMenuOpen ? styles.hamburgerOpen : ""}`}
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                    aria-expanded={isMenuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;