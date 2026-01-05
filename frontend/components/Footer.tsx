import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerContent}>
                    <div className={styles.footerSection}>
                        <h3>🏘️ RealEstate Portal</h3>
                        <p>Your trusted partner for property buying, selling, renting, and construction services.</p>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="/properties">Properties</a></li>
                            <li><a href="/portfolio">Portfolio</a></li>
                            <li><a href="/contact">Contact Us</a></li>
                        </ul>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>Services</h4>
                        <ul>
                            <li>Property Sales</li>
                            <li>Property Rentals</li>
                            <li>Interior Design</li>
                            <li>Construction</li>
                        </ul>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>Contact</h4>
                        <ul>
                            <li>📞 +91-XXXXXXXXXX</li>
                            <li>📧 info@realestate.com</li>
                            <li>📍 Your City, India</li>
                        </ul>
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <p>&copy; {new Date().getFullYear()} RealEstate Portal. All rights reserved.</p>
                    <p>Built with ❤️ for local real estate businesses</p>
                </div>
            </div>
        </footer>
    );
}
