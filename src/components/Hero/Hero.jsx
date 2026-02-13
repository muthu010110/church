import { Link } from 'react-router-dom';
import { FaPlay, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import heroBg from '../../assets/images/hero-bg.png';
import './Hero.scss';

const Hero = () => {
    return (
        <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <div className="hero-badge">
                    <span>Welcome to</span>
                </div>
                <h1 className="hero-title">
                    Apostolic Fire Fellowship
                    <span className="highlight"></span>
                </h1>
                <p className="hero-subtitle">
                    Striving to do His Will — We assemble to praise God, listen to Him, and respond to what He has said. We cultivate each other in faith and complete submission to Jesus Christ.
                </p>
                <div className="hero-buttons">
                    <Link to="/about#visitors" className="btn-primary">
                        <FaCalendarAlt /> Plan Your Visit
                    </Link>
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                        <FaPlay /> Watch Live
                    </a>
                </div>
                <div className="hero-info">
                    <div className="info-item">
                        <FaCalendarAlt className="info-icon" />
                        <div>
                            <span className="info-label">Sunday Worship</span>
                            <span className="info-value">09:00 AM</span>
                        </div>
                    </div>
                    <div className="info-divider"></div>
                    <div className="info-item">
                        <FaMapMarkerAlt className="info-icon" />
                        <div>
                            <span className="info-label">Location</span>
                            <span className="info-value">Periyanayagapuram Rd,Tuticorin</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hero-scroll">
                <span>Scroll to explore</span>
                <div className="scroll-indicator"></div>
            </div>
        </section>
    );
};

export default Hero;
