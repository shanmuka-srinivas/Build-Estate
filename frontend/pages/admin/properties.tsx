import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { propertyAPI } from '@/services/api';
import styles from '@/styles/Dashboard.module.css';
import { useRouter } from 'next/router';

export default function AdminProperties() {
    const router = useRouter();
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        property_type: 'house',
        purpose: 'sale',
        price: '',
        location: '',
        bedrooms: '',
        bathrooms: '',
        area_sqft: '',
        images: [] // Simple implementation: will accept comma separated URLs
    });
    const [imageUrls, setImageUrls] = useState('');

    useEffect(() => {
        loadProperties();
    }, []);

    const loadProperties = async () => {
        try {
            const data = await propertyAPI.getAll();
            setProperties(data);
        } catch (error) {
            console.error('Error loading properties:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this property?')) {
            try {
                await propertyAPI.delete(id);
                loadProperties(); // Refresh list
            } catch (error) {
                alert('Failed to delete property');
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            // Process form data
            const payload = {
                ...formData,
                price: Number(formData.price),
                bedrooms: Number(formData.bedrooms),
                bathrooms: Number(formData.bathrooms),
                area_sqft: Number(formData.area_sqft),
                images: imageUrls.split(',').map(url => url.trim()).filter(url => url)
            };

            await propertyAPI.create(payload);
            setShowForm(false);
            loadProperties();
            // Reset form
            setFormData({
                title: '', description: '', property_type: 'house', purpose: 'sale',
                price: '', location: '', bedrooms: '', bathrooms: '', area_sqft: '', images: []
            });
            setImageUrls('');
        } catch (error) {
            console.error('Error creating property:', error);
            alert('Failed to create property');
        }
    };

    const handleChange = (e: any) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className={styles.dashboard}>
            <div className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <h2>Admin Panel</h2>
                </div>
                <nav className={styles.sidebarNav}>
                    <a href="/admin/dashboard">← Back to Dashboard</a>
                </nav>
            </div>

            <div className={styles.mainContent}>
                <div className={styles.topBar}>
                    <h1>Manage Properties</h1>
                    <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                        {showForm ? 'Cancel' : '+ Add New Property'}
                    </button>
                </div>

                {showForm && (
                    <div className="card mb-4" style={{ padding: '2rem' }}>
                        <h3>Add New Property</h3>
                        <form onSubmit={handleSubmit} className="grid grid-2">
                            <div className="form-group">
                                <label className="form-label">Title</label>
                                <input type="text" name="title" className="form-input" required value={formData.title} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Location</label>
                                <input type="text" name="location" className="form-input" required value={formData.location} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Price (₹)</label>
                                <input type="number" name="price" className="form-input" required value={formData.price} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Type</label>
                                <select name="property_type" className="form-select" value={formData.property_type} onChange={handleChange}>
                                    <option value="house">House</option>
                                    <option value="flat">Flat</option>
                                    <option value="plot">Plot</option>
                                    <option value="commercial">Commercial</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Purpose</label>
                                <select name="purpose" className="form-select" value={formData.purpose} onChange={handleChange}>
                                    <option value="sale">Sale</option>
                                    <option value="rent">Rent</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Stats</label>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <input type="number" name="bedrooms" placeholder="Beds" className="form-input" value={formData.bedrooms} onChange={handleChange} />
                                    <input type="number" name="bathrooms" placeholder="Baths" className="form-input" value={formData.bathrooms} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label">Image URLs (comma separated)</label>
                                <input type="text" className="form-input" value={imageUrls} onChange={(e) => setImageUrls(e.target.value)} placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg" />
                            </div>
                            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label">Description</label>
                                <textarea name="description" className="form-textarea" required value={formData.description} onChange={handleChange}></textarea>
                            </div>
                            <div className="form-group">
                                <button type="submit" className="btn btn-primary">Save Property</button>
                            </div>
                        </form>
                    </div>
                )}

                <div className={styles.inquiriesTable}>
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Location</th>
                                <th>Price</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {properties.map((p: any) => (
                                <tr key={p.id}>
                                    <td>{p.title}</td>
                                    <td>{p.location}</td>
                                    <td>₹{p.price.toLocaleString()}</td>
                                    <td><span className={`badge ${styles[p.status]}`}>{p.status}</span></td>
                                    <td>
                                        <button onClick={() => handleDelete(p.id)} className="btn btn-danger btn-small">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
