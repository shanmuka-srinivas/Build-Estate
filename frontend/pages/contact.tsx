import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { inquiryAPI } from '@/services/api';
import styles from '@/styles/Contact.module.css';

export default function Contact() {
    const [formData, setFormData] = useState({
        property_id: '1', // Default to first property
        name: '',
        phone: '',
        email: '',
        message: '',
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess(false);

        try {
            await inquiryAPI.create(formData);
            setSuccess(true);
            setFormData({
                property_id: '1',
                name: '',
                phone: '',
                email: '',
                message: '',
            });
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Failed to submit inquiry. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />

            <div className={styles.contactPage}>
                <div className="container">
                    <div className={styles.pageHeader}>
                        <h1>Contact Us</h1>
                        <p>Get in touch with our team for any inquiries</p>
                    </div>

                    <div className={styles.contactContent}>
                        <div className={styles.contactInfo}>
                            <div className={`card ${styles.infoCard}`}>
                                <div className={styles.infoIcon}>📞</div>
                                <h3>Phone</h3>
                                <p>+91-XXXXXXXXXX</p>
                                <p>Mon-Sat: 9 AM - 6 PM</p>
                            </div>

                            <div className={`card ${styles.infoCard}`}>
                                <div className={styles.infoIcon}>📧</div>
                                <h3>Email</h3>
                                <p>info@realestate.com</p>
                                <p>We'll respond within 24 hours</p>
                            </div>

                            <div className={`card ${styles.infoCard}`}>
                                <div className={styles.infoIcon}>📍</div>
                                <h3>Office</h3>
                                <p>123 Real Estate Street</p>
                                <p>Your City, State - 123456</p>
                            </div>
                        </div>

                        <div className={`card ${styles.contactForm}`}>
                            <h2>Send us a Message</h2>
                            <p className={styles.formDescription}>
                                Fill out the form below and we'll get back to you soon
                            </p>

                            {success && (
                                <div className="alert alert-success">
                                    Thank you for your inquiry! We'll contact you soon.
                                </div>
                            )}

                            {error && (
                                <div className="alert alert-error">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label className="form-label">Your Name *</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your full name"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Phone Number *</label>
                                    <input
                                        type="tel"
                                        className="form-input"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        placeholder="+91-XXXXXXXXXX"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Email Address *</label>
                                    <input
                                        type="email"
                                        className="form-input"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="your.email@example.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Message *</label>
                                    <textarea
                                        className="form-textarea"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        placeholder="Tell us about your requirements..."
                                        rows={6}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-large"
                                    disabled={loading}
                                    style={{ width: '100%' }}
                                >
                                    {loading ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}
