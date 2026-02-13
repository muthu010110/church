import { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane, FaPray } from 'react-icons/fa';
import './Contact.scss';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const [prayerRequest, setPrayerRequest] = useState({
        name: '',
        email: '',
        request: '',
        isPrivate: false,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePrayerChange = (e) => {
        const { name, value, type, checked } = e.target;
        setPrayerRequest(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    const handlePrayerSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for sharing your prayer request. Our prayer team will be lifting you up.');
        setPrayerRequest({ name: '', email: '', request: '', isPrivate: false });
    };

    return (
        <main className="contact-page">
            {/* Hero Section */}
            <section className="page-hero">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1>Contact Us</h1>
                    <p>We'd love to hear from you</p>
                </div>
            </section>

            {/* Contact Info & Form */}
            <section className="section contact-section">
                <div className="container">
                    <div className="contact-grid">
                        <div className="contact-info">
                            <h2>Get In Touch</h2>
                            <p>Have questions? Want to learn more about our church? We're here to help. Reach out using any of the methods below or fill out the contact form.</p>

                            <div className="info-cards">
                                <div className="info-card">
                                    <FaMapMarkerAlt className="info-icon" />
                                    <div>
                                        <h4>Address</h4>
                                        <p>Periyanayagapuram Rd,Tuticorin<br />Thoothukudi,TamilNadu,South India</p>
                                    </div>
                                </div>

                                <div className="info-card">
                                    <FaPhone className="info-icon" />
                                    <div>
                                        <h4>Phone</h4>
                                        <a href="tel:+919629629627">(+91) 962-962-9627</a>
                                    </div>
                                </div>

                                <div className="info-card">
                                    <FaEnvelope className="info-icon" />
                                    <div>
                                        <h4>Email</h4>
                                        <a href="mailto:apostolicfirefellowship@gmail.com">apostolicfirefellowship@gmail.com</a>
                                    </div>
                                </div>

                                <div className="info-card">
                                    <FaClock className="info-icon" />
                                    <div>
                                        <h4>Office Hours</h4>
                                        <p>Mon-Fri: 9:00 AM - 5:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="contact-form-wrapper">
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <h3>Send Us a Message</h3>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="name">Your Name *</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email">Email Address *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="phone">Phone Number</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="subject">Subject *</label>
                                        <select
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select a subject</option>
                                            <option value="general">General Inquiry</option>
                                            <option value="visit">Planning a Visit</option>
                                            <option value="membership">Membership</option>
                                            <option value="ministry">Ministry Questions</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Your Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn-submit">
                                    <FaPaperPlane /> Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Prayer Request */}
            <section id="prayer" className="section prayer-section">
                <div className="container">
                    <div className="prayer-content">
                        <div className="prayer-intro">
                            <FaPray className="prayer-icon" />
                            <h2>Prayer Request</h2>
                            <p>"The prayer of a righteous person is powerful and effective." - James 5:16</p>
                            <p>Our prayer team is committed to lifting up your needs to the Lord. Share your prayer request with us, and we will pray for you.</p>
                        </div>

                        <form className="prayer-form" onSubmit={handlePrayerSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="prayerName">Your Name</label>
                                    <input
                                        type="text"
                                        id="prayerName"
                                        name="name"
                                        value={prayerRequest.name}
                                        onChange={handlePrayerChange}
                                        placeholder="Optional"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="prayerEmail">Email</label>
                                    <input
                                        type="email"
                                        id="prayerEmail"
                                        name="email"
                                        value={prayerRequest.email}
                                        onChange={handlePrayerChange}
                                        placeholder="Optional"
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label htmlFor="request">Your Prayer Request *</label>
                                <textarea
                                    id="request"
                                    name="request"
                                    rows="5"
                                    value={prayerRequest.request}
                                    onChange={handlePrayerChange}
                                    required
                                    placeholder="Share your prayer request..."
                                ></textarea>
                            </div>
                            <div className="form-group checkbox-group">
                                <input
                                    type="checkbox"
                                    id="isPrivate"
                                    name="isPrivate"
                                    checked={prayerRequest.isPrivate}
                                    onChange={handlePrayerChange}
                                />
                                <label htmlFor="isPrivate">Keep my request private (only pastoral staff will see)</label>
                            </div>
                            <button type="submit" className="btn-submit">
                                <FaPray /> Submit Prayer Request
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Map */}
            <section className="map-section">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.789!2d-95.123!3d29.456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDI3JzIxLjYiTiA5NcKwMDcnMjIuOCJX!5e0!3m2!1sen!2sus!4v1234567890"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Church Location"
                ></iframe>
            </section>
        </main>
    );
};

export default Contact;
