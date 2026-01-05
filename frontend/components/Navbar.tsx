import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        router.push('/');
    };

    return (
        <nav className={styles.navbar}>
            <div className="container">
                <div className={styles.navContent}>
                    <Link href="/" className={styles.logo}>
                        <span className={styles.logoIcon}>🏘️</span>
                        <span className={styles.logoText}>RealEstate Portal</span>
                    </Link>

                    <button
                        className={styles.menuToggle}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <div className={`${styles.navLinks} ${menuOpen ? styles.open : ''}`}>
                        <Link
                            href="/"
                            className={router.pathname === '/' ? styles.active : ''}
                        >
                            Home
                        </Link>
                        <Link
                            href="/properties"
                            className={router.pathname.includes('/properties') ? styles.active : ''}
                        >
                            Properties
                        </Link>
                        <Link
                            href="/portfolio"
                            className={router.pathname.includes('/portfolio') ? styles.active : ''}
                        >
                            Portfolio
                        </Link>
                        <Link
                            href="/contact"
                            className={router.pathname === '/contact' ? styles.active : ''}
                        >
                            Contact
                        </Link>

                        {user ? (
                            <>
                                <Link
                                    href="/admin/dashboard"
                                    className={`${styles.adminLink} ${router.pathname.includes('/admin') ? styles.active : ''}`}
                                >
                                    Dashboard
                                </Link>
                                <button onClick={handleLogout} className={styles.logoutBtn}>
                                    Logout ({user.username})
                                </button>
                            </>
                        ) : (
                            <Link href="/admin/login" className={styles.loginBtn}>
                                Admin Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
