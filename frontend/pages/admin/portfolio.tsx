import { useState, useEffect } from 'react';
import { portfolioAPI } from '@/services/api';
import styles from '@/styles/Dashboard.module.css';

export default function AdminPortfolio() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        service_type: 'interiors',
        description: '',
        completion_date: '',
        images: [] // Simple CSV implementation
    });
    const [imageUrls, setImageUrls] = useState('');

    useEffect(() => {
        loadPortfolio();
    }, []);

    const loadPortfolio = async () => {
        try {
            const data = await portfolioAPI.getAll();
            setItems(data);
        } catch (error) {
            console.error('Error loading portfolio:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Delete this portfolio item?')) {
            try {
                await portfolioAPI.delete(id);
                loadPortfolio();
            } catch (error) {
                alert('Failed to delete item');
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const payload = {
                ...formData,
                images: imageUrls.split(',').map(url => url.trim()).filter(url => url)
            };
            await portfolioAPI.create(payload);
            setShowForm(false);
            loadPortfolio();
            setFormData({
                title: '', service_type: 'interiors', description: '', completion_date: '', images: []
            });
            setImageUrls('');
        } catch (error) {
            alert('Failed to create portfolio item');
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
                    <h1>Manage Portfolio</h1>
                    <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                        {showForm ? 'Cancel' : '+ Add Project'}
                    </button>
                </div>

                {showForm && (
                    <div className="card mb-4" style={{ padding: '2rem' }}>
                        <h3>Add New Project</h3>
                        <form onSubmit={handleSubmit} className="grid grid-2">
                            <div className="form-group">
                                <label className="form-label">Project Title</label>
                                <input type="text" name="title" className="form-input" required value={formData.title} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Service Type</label>
                                <select name="service_type" className="form-select" value={formData.service_type} onChange={handleChange}>
                                    <option value="painting">Painting</option>
                                    <option value="flooring">Flooring</option>
                                    <option value="interiors">Interiors</option>
                                    <option value="construction">Construction</option>
                                    <option value="renovation">Renovation</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Completion Date</label>
                                <input type="date" name="completion_date" className="form-input" required value={formData.completion_date} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Image URLs</label>
                                <input type="text" className="form-input" value={imageUrls} onChange={(e) => setImageUrls(e.target.value)} placeholder="Comma separated URLs" />
                            </div>
                            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label">Description</label>
                                <textarea name="description" className="form-textarea" required value={formData.description} onChange={handleChange}></textarea>
                            </div>
                            <div className="form-group">
                                <button type="submit" className="btn btn-primary">Save Project</button>
                            </div>
                        </form>
                    </div>
                )}

                <div className={styles.inquiriesTable}>
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Service</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item: any) => (
                                <tr key={item.id}>
                                    <td>{item.title}</td>
                                    <td style={{ textTransform: 'capitalize' }}>{item.service_type}</td>
                                    <td>{item.completion_date}</td>
                                    <td>
                                        <button onClick={() => handleDelete(item.id)} className="btn btn-danger btn-small">Delete</button>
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
