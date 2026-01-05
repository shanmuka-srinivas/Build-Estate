import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { propertyAPI } from '@/services/api';
import styles from '@/styles/Properties.module.css';

export default function Properties() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        property_type: '',
        purpose: '',
        min_price: '',
        max_price: '',
        location: '',
    });

    useEffect(() => {
        loadProperties();
    }, [filters]);

    const loadProperties = async () => {
        setLoading(true);
        try {
            const cleanFilters = Object.fromEntries(
                Object.entries(filters).filter(([_, v]) => v !== '')
            );
            const data = await propertyAPI.getAll(cleanFilters);
            setProperties(data);
        } catch (error) {
            console.error('Error loading properties:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    return (
        <>
            <Navbar />

            <div className={styles.propertiesPage}>
                <div className="container">
                    <div className={styles.pageHeader}>
                        <h1>Browse Properties</h1>
                        <p>Find your perfect property from our extensive collection</p>
                    </div>

                    {/* Filters */}
                    <div className={`card ${styles.filtersCard}`}>
                        <div className={styles.filters}>
                            <div className="form-group">
                                <label className="form-label">Property Type</label>
                                <select
                                    className="form-select"
                                    name="property_type"
                                    value={filters.property_type}
                                    onChange={handleFilterChange}
                                >
                                    <option value="">All Types</option>
                                    <option value="house">House</option>
                                    <option value="flat">Flat</option>
                                    <option value="plot">Plot</option>
                                    <option value="commercial">Commercial</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Purpose</label>
                                <select
                                    className="form-select"
                                    name="purpose"
                                    value={filters.purpose}
                                    onChange={handleFilterChange}
                                >
                                    <option value="">All</option>
                                    <option value="sale">For Sale</option>
                                    <option value="rent">For Rent</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Min Price (₹)</label>
                                <input
                                    type="number"
                                    className="form-input"
                                    name="min_price"
                                    value={filters.min_price}
                                    onChange={handleFilterChange}
                                    placeholder="Min"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Max Price (₹)</label>
                                <input
                                    type="number"
                                    className="form-input"
                                    name="max_price"
                                    value={filters.max_price}
                                    onChange={handleFilterChange}
                                    placeholder="Max"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Location</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    name="location"
                                    value={filters.location}
                                    onChange={handleFilterChange}
                                    placeholder="Search location"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Results */}
                    <div className={styles.results}>
                        <p className={styles.resultCount}>
                            {loading ? 'Loading...' : `${properties.length} properties found`}
                        </p>

                        {loading ? (
                            <div className="text-center">
                                <div className="spinner"></div>
                            </div>
                        ) : properties.length === 0 ? (
                            <div className={`card ${styles.noResults}`}>
                                <h3>No properties found</h3>
                                <p>Try adjusting your filters</p>
                            </div>
                        ) : (
                            <div className="grid grid-3">
                                {properties.map((property: any) => (
                                    <Link href={`/properties/${property.id}`} key={property.id} className={styles.propertyCard}>
                                        <div className="card">
                                            {property.images && property.images.length > 0 && (
                                                <div className={styles.propertyImage}>
                                                    <img src={property.images[0]} alt={property.title} />
                                                    <div className={`badge ${styles.purposeBadge}`}>
                                                        {property.purpose === 'sale' ? 'For Sale' : 'For Rent'}
                                                    </div>
                                                    <div className={`badge ${styles.statusBadge} ${styles[property.status]}`}>
                                                        {property.status}
                                                    </div>
                                                </div>
                                            )}
                                            <div className="card-body">
                                                <h3>{property.title}</h3>
                                                <p className={styles.location}>📍 {property.location}</p>
                                                <p className={styles.description}>
                                                    {property.description.slice(0, 120)}...
                                                </p>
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
                </div>
            </div>

            <Footer />
        </>
    );
}
