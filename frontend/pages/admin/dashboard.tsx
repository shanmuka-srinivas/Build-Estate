import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { propertyAPI, inquiryAPI, portfolioAPI, authAPI } from '@/services/api';
import styles from '@/styles/Dashboard.module.css';

export default function AdminDashboard() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [stats, setStats] = useState({
        properties: 0,
        inquiries: 0,
        portfolio: 0,
    });
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const userData = await authAPI.getCurrentUser();
            setUser(userData);
            loadDashboardData();
        } catch (error) {
            router.push('/admin/login');
        }
    };

    const loadDashboardData = async () => {
        try {
            const [properties, inquiries, portfolio] = await Promise.all([
                propertyAPI.getAll(),
                inquiryAPI.getAll(),
                portfolioAPI.getAll(),
            ]);

            setStats({
                properties: properties.length,
                inquiries: inquiries.length,
                portfolio: portfolio.length,
            });

            setInquiries(inquiries.slice(0, 5)); // Latest 5 inquiries
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/');
    };

    if (loading) {
        return (
            <div className={styles.loading}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className={styles.dashboard}>
            {/* Sidebar */}
            <div className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <h2>🏘️ Admin Panel</h2>
                    <p>{user?.full_name}</p>
                    <span className="badge badge-primary">{user?.role}</span>
                </div>

                <nav className={styles.sidebarNav}>
                    <Link href="/admin/dashboard" className={styles.active}>
                        📊 Dashboard
                    </Link>
                    <Link href="/admin/properties">
                        🏠 Properties
                    </Link>
                    <Link href="/admin/inquiries">
                        📝 Inquiries
                    </Link>
                    <Link href="/admin/portfolio">
                        🎨 Portfolio
                    </Link>
                    <hr />
                    <Link href="/">
                        🌐 View Website
                    </Link>
                    <button onClick={handleLogout} className={styles.logoutBtn}>
                        🚪 Logout
                    </button>
                </nav>
            </div>

            {/* Main Content */}
            <div className={styles.mainContent}>
                <div className={styles.topBar}>
                    <h1>Dashboard Overview</h1>
                </div>

                {/* Stats Cards */}
                <div className={styles.statsGrid}>
                    <div className={`card ${styles.statCard}`}>
                        <div className={styles.statIcon} style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
                            🏠
                        </div>
                        <div className={styles.statContent}>
                            <h3>{stats.properties}</h3>
                            <p>Total Properties</p>
                        </div>
                    </div>

                    <div className={`card ${styles.statCard}`}>
                        <div className={styles.statIcon} style={{ background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}>
                            📝
                        </div>
                        <div className={styles.statContent}>
                            <h3>{stats.inquiries}</h3>
                            <p>Customer Inquiries</p>
                        </div>
                    </div>

                    <div className={`card ${styles.statCard}`}>
                        <div className={styles.statIcon} style={{ background: 'linear-gradient(135deg, #4facfe, #00f2fe)' }}>
                            🎨
                        </div>
                        <div className={styles.statContent}>
                            <h3>{stats.portfolio}</h3>
                            <p>Portfolio Items</p>
                        </div>
                    </div>
                </div>

                {/* Recent Inquiries */}
                <div className={`card ${styles.recentSection}`}>
                    <div className={styles.sectionHeader}>
                        <h2>Recent Inquiries</h2>
                        <Link href="/admin/inquiries" className="btn btn-outline btn-small">
                            View All
                        </Link>
                    </div>

                    {inquiries.length === 0 ? (
                        <p className="text-center text-secondary">No inquiries yet</p>
                    ) : (
                        <div className={styles.inquiriesTable}>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Contact</th>
                                        <th>Property ID</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {inquiries.map((inquiry: any) => (
                                        <tr key={inquiry.id}>
                                            <td>{inquiry.name}</td>
                                            <td>
                                                <div>{inquiry.phone}</div>
                                                <div className={styles.email}>{inquiry.email}</div>
                                            </td>
                                            <td>#{inquiry.property_id}</td>
                                            <td>
                                                <span className={`badge badge-${inquiry.status === 'new' ? 'warning' :
                                                        inquiry.status === 'contacted' ? 'primary' : 'success'
                                                    }`}>
                                                    {inquiry.status}
                                                </span>
                                            </td>
                                            <td>{new Date(inquiry.created_at).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Quick Actions */}
                <div className={styles.quickActions}>
                    <h2>Quick Actions</h2>
                    <div className={styles.actionsGrid}>
                        <Link href="/admin/properties" className="btn btn-primary">
                            ➕ Add New Property
                        </Link>
                        <Link href="/admin/portfolio" className="btn btn-primary">
                            ➕ Add Portfolio Item
                        </Link>
                        <Link href="/admin/inquiries" className="btn btn-outline">
                            📋 Manage Inquiries
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
