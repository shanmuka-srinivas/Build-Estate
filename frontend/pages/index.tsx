import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { propertyAPI } from '@/services/api';
import styles from '@/styles/Home.module.css';

export default function Home() {
    const [featuredProperties, setFeaturedProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadFeaturedProperties();
    }, []);

    const loadFeaturedProperties = async () => {
        try {
            const data = await propertyAPI.getAll({ status: 'available' });
            setFeaturedProperties(data.slice(0, 3)); // Show first 3 properties
        } catch (error) {
            console.error('Error loading properties:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroContent}>
                        <h1 className={styles.heroTitle}>Find Your Dream Property</h1>
                        <p className={styles.heroSubtitle}>
                            Explore premium properties for sale and rent, backed by expert construction services
                        </p>
                        <div className={styles.heroButtons}>
                            <Link href="/properties" className="btn btn-primary btn-large">
                                Browse Properties
                            </Link>
                            <Link href="/portfolio" className="btn btn-outline btn-large">
                                View Portfolio
                            </Link>
                        </div>
                    </div>
                </div>
                <div className={styles.heroOverlay}></div>
            </section>

            {/* Services Section */}
            <section className={styles.services}>
                <div className="container">
                    <h2 className="text-center">Our Services</h2>
                    <p className="text-center text-secondary mb-4">
                        Comprehensive real estate solutions for all your needs
                    </p>

                    <div className="grid grid-3">
                        <div className={`card ${styles.serviceCard}`}>
                            <div className={styles.serviceIcon}>🏠</div>
                            <h3>Property Sales</h3>
                            <p>Find your perfect home from our extensive collection of premium properties</p>
                        </div>

                        <div className={`card ${styles.serviceCard}`}>
                            <div className={styles.serviceIcon}>🔑</div>
                            <h3>Property Rentals</h3>
                            <p>Discover quality rental properties in prime locations across the city</p>
                        </div>

                        <div className={`card ${styles.serviceCard}`}>
                            <div className={styles.serviceIcon}>🛠️</div>
                            <h3>Construction Services</h3>
                            <p>Expert construction, renovation, and interior design services</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Properties */}
            <section className={styles.featured}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <h2>Featured Properties</h2>
                        <Link href="/properties" className="btn btn-outline">
                            View All Properties →
                        </Link>
                    </div>

                    {loading ? (
                        <div className="text-center">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <div className="grid grid-3">
                            {featuredProperties.map((property: any) => (
                                <Link href={`/properties/${property.id}`} key={property.id} className={styles.propertyCard}>
                                    <div className="card">
                                        {property.images && property.images.length > 0 && (
                                            <div className={styles.propertyImage}>
                                                <img src={property.images[0]} alt={property.title} />
                                                <div className={`badge ${styles.purposeBadge}`}>
                                                    {property.purpose === 'sale' ? 'For Sale' : 'For Rent'}
                                                </div>
                                            </div>
                                        )}
                                        <div className="card-body">
                                            <h3>{property.title}</h3>
                                            <p className={styles.location}>📍 {property.location}</p>
                                            <p className={styles.description}>{property.description.slice(0, 100)}...</p>
                                            <div className={styles.propertyFooter}>
                                                <div className={styles.price}>
                                                    ₹{property.price.toLocaleString('en-IN')}
                                                    {property.purpose === 'rent' && <span>/month</span>}
                                                </div>
                                                <div className={styles.details}>
                                                    {property.bedrooms && `${property.bedrooms} BHK`}
                                                    {property.area_sqft && ` • ${property.area_sqft} sq ft`}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.cta}>
                <div className="container">
                    <div className={styles.ctaContent}>
                        <h2>Ready to Find Your Property?</h2>
                        <p>Get in touch with us today and let our experts help you find the perfect property</p>
                        <Link href="/contact" className="btn btn-primary btn-large">
                            Contact Us Now
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
