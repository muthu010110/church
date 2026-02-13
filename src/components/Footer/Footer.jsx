import { Link } from 'react-router-dom';
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaTwitter,
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaClock,
} from 'react-icons/fa';
import './Footer.scss';

const Footer = () => {
    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Ministries', path: '/ministries' },
        { name: 'Sermons', path: '/sermons' },
        { name: 'Events', path: '/events' },
        { name: 'Contact', path: '/contact' },
    ];

    const resources = [
        { name: 'Prayer Request', path: '/contact#prayer' },
        { name: 'Bible Search', path: '/resources/bible' },
        { name: 'Watch Live', path: '/live' },
        { name: 'Give Online', path: '/donate' },
    ];

    const socialLinks = [
        { icon: <FaFacebookF />, url: 'https://facebook.com', label: 'Facebook' },
        { icon: <FaInstagram />, url: 'https://instagram.com', label: 'Instagram' },
        { icon: <FaYoutube />, url: 'https://youtube.com', label: 'YouTube' },
        { icon: <FaTwitter />, url: 'https://twitter.com', label: 'Twitter' },
    ];

    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-about">
                            <div className="footer-logo">
                                <span className="logo-icon">✝</span>
                                <div className="logo-text">
                                    <span className="church-name">Apostolic Fire</span>
                                    <span className="church-subtitle">Fellowship</span>
                                </div>
                            </div>
                            <p>A place where faith comes alive. Join us as we worship, learn, and grow together in the love of Jesus Christ.</p>
                            <div className="social-links">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="footer-links">
                            <h4>Quick Links</h4>
                            <ul>
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link to={link.path}>{link.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-links">
                            <h4>Resources</h4>
                            <ul>
                                {resources.map((link, index) => (
                                    <li key={index}>
                                        <Link to={link.path}>{link.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-contact">
                            <h4>Contact Us</h4>
                            <ul>
                                <li>
                                    <FaMapMarkerAlt />
                                    <span>Periyanayagapuram Rd,Tuticorin<br />Thoothukudi,TamilNadu,South India</span>
                                </li>
                                <li>
                                    <FaPhone />
                                    <a href="tel:+919629629627">(+91) 962-962-9627</a>
                                </li>
                                <li>
                                    <FaEnvelope />
                                    <a href="mailto:apostolicfirefellowship@gmail.com">apostolicfirefellowship@gmail.com</a>
                                </li>
                                <li>
                                    <FaClock />
                                    <span>Sunday: 9:00 AM - 11:30 AM</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Apostolic Fire Fellowship. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms of Use</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
