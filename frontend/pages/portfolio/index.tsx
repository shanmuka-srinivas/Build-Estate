import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { portfolioAPI } from '@/services/api';
import styles from '@/styles/Portfolio.module.css';

export default function Portfolio() {
    const [portfolioItems, setPortfolioItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('');

    useEffect(() => {
        loadPortfolio();
    }, [filter]);

    const loadPortfolio = async () => {
        setLoading(true);
        try {
            const params = filter ? { service_type: filter } : {};
            const data = await portfolioAPI.getAll(params);
            setPortfolioItems(data);
        } catch (error) {
            console.error('Error loading portfolio:', error);
        } finally {
            setLoading(false);
        }
    };

    const serviceTypes = [
        { value: '', label: 'All Services' },
        { value: 'painting', label: 'Painting' },
        { value: 'flooring', label: 'Flooring' },
        { value: 'interiors', label: 'Interiors' },
        { value: 'construction', label: 'Construction' },
        { value: 'renovation', label: 'Renovation' },
        { value: 'other', label: 'Other' },
    ];

    return (
        <>
            <Navbar />

            <div className={styles.portfolioPage}>
                <div className="container">
                    <div className={styles.pageHeader}>
                        <h1>Our Work Portfolio</h1>
                        <p>Explore our completed construction and renovation projects</p>
                    </div>

                    {/* Filter Tabs */}
                    <div className={styles.filterTabs}>
                        {serviceTypes.map((type) => (
                            <button
                                key={type.value}
                                className={`${styles.filterTab} ${filter === type.value ? styles.active : ''}`}
                                onClick={() => setFilter(type.value)}
                            >
                                {type.label}
                            </button>
                        ))}
                    </div>

                    {/* Portfolio Grid */}
                    {loading ? (
                        <div className="text-center">
                            <div className="spinner"></div>
                        </div>
                    ) : portfolioItems.length === 0 ? (
                        <div className={`card ${styles.noResults}`}>
                            <h3>No portfolio items found</h3>
                            <p>Check back soon for our latest projects</p>
                        </div>
                    ) : (
                        <div className="grid grid-3">
                            {portfolioItems.map((item: any) => (
                                <div key={item.id} className={`card ${styles.portfolioCard}`}>
                                    {item.images && item.images.length > 0 && (
                                        <div className={styles.portfolioImage}>
                                            <img src={item.images[0]} alt={item.title} />
                                            <div className={`badge ${styles.serviceBadge}`}>
                                                {item.service_type}
                                            </div>
                                        </div>
                                    )}
                                    <div className="card-body">
                                        <h3>{item.title}</h3>
                                        <p className={styles.description}>{item.description}</p>
                                        <div className={styles.portfolioFooter}>
                                            <div className={styles.completionDate}>
                                                📅 Completed: {new Date(item.completion_date).toLocaleDateString('en-IN', {
                                                    month: 'short',
                                                    year: 'numeric'
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </>
    );
}
