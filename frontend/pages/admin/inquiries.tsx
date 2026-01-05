import { useState, useEffect } from 'react';
import { inquiryAPI } from '@/services/api';
import styles from '@/styles/Dashboard.module.css';

export default function AdminInquiries() {
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadInquiries();
    }, []);

    const loadInquiries = async () => {
        try {
            const data = await inquiryAPI.getAll();
            setInquiries(data);
        } catch (error) {
            console.error('Error loading inquiries:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id: string, newStatus: string) => {
        try {
            await inquiryAPI.update(id, { status: newStatus });
            loadInquiries();
        } catch (error) {
            alert('Failed to update status');
        }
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
                <h1>Inquiries & Leads</h1>

                <div className={styles.inquiriesTable}>
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Name</th>
                                <th>Contact</th>
                                <th>Message</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {inquiries.map((inq: any) => (
                                <tr key={inq.id}>
                                    <td>{new Date(inq.created_at).toLocaleDateString()}</td>
                                    <td>{inq.name}</td>
                                    <td>
                                        {inq.email}<br />
                                        <small>{inq.phone}</small>
                                    </td>
                                    <td style={{ maxWidth: '300px' }}>{inq.message}</td>
                                    <td><span className={`badge ${styles[inq.status] || 'badge-gray'}`}>{inq.status}</span></td>
                                    <td>
                                        <select
                                            value={inq.status}
                                            onChange={(e) => handleStatusUpdate(inq.id, e.target.value)}
                                            style={{ padding: '5px', borderRadius: '4px' }}
                                        >
                                            <option value="new">New</option>
                                            <option value="contacted">Contacted</option>
                                            <option value="closed">Closed</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {inquiries.length === 0 && <p style={{ padding: '2rem', textAlign: 'center' }}>No inquiries found.</p>}
                </div>
            </div>
        </div>
    );
}
