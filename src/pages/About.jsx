import { FaUser, FaHistory, FaCross, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import pastorImage from '../assets/images/pastor.png';
import churchImage from '../assets/images/church-interior.png';
import './About.scss';

const About = () => {
    const [visitorsRef, visitorsVisible] = useScrollAnimation();
    const [pastorRef, pastorVisible] = useScrollAnimation();
    const [beliefsRef, beliefsVisible] = useScrollAnimation({ threshold: 0.1 });
    const [historyRef, historyVisible] = useScrollAnimation({ threshold: 0.1 });
    const [locationRef, locationVisible] = useScrollAnimation();

    return (
        <main className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1>About Our Church</h1>
                    <p>Discover who we are and what we believe</p>
                </div>
            </section>

            {/* First Time Visitors */}
            <section id="visitors" className="section visitors-section">
                <div className="container">
                    <div
                        ref={visitorsRef}
                        className={`content-grid scroll-fade-up ${visitorsVisible ? 'visible' : ''}`}
                    >
                        <div className="content-text">
                            <span className="section-badge">
                                <FaUser /> First Time Visitors
                            </span>
                            <h2>What to Expect</h2>
                            <p>We know that visiting a new church can be intimidating, but we want you to feel at home from the moment you arrive. Here's what you can expect when you join us for a service:</p>

                            <ul className="expect-list">
                                <li><strong>Friendly Greeters</strong> - You'll be welcomed with a warm smile and a handshake at the door.</li>
                                <li><strong>Engaging Worship</strong> - Our service features a blend of traditional and contemporary worship music.</li>
                                <li><strong>Biblical Teaching</strong> - Each sermon is rooted in Scripture and applicable to your daily life.</li>
                                <li><strong>Children's Programs</strong> - We have safe and fun environments for kids of all ages.</li>
                            </ul>
                        </div>
                        <div className="content-image">
                            <img src={churchImage} alt="Church Interior" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Meet the Pastor */}
            <section id="pastor" className="section pastor-section">
                <div className="container">
                    <div
                        ref={pastorRef}
                        className={`content-grid reverse scroll-fade-in ${pastorVisible ? 'visible' : ''}`}
                    >
                        <div className="content-text">
                            <span className="section-badge">
                                <FaCross /> Meet Our Pastor
                            </span>
                            <h2>Leadership</h2>
                            <p>Pastor Ravi Jesuran has been serving Apostolic Fire Fellowship since 2021. With over 20 years of ministry experience, he brings a passion for teaching God's Word and shepherding His people.</p>
                            <p>He holds a Master of Divinity from Southwestern Baptist Theological Seminary. He and his wife, Grace, have been married for 25 years and have three children.</p>
                            <blockquote>
                                "My heart is to see every person experience the transforming love of Jesus Christ and grow in their relationship with Him."
                                <cite>— Pastor Ravi Jesuran</cite>
                            </blockquote>
                        </div>
                        <div className="content-image pastor-image">
                            <img src={pastorImage} alt="Pastor Ravi Jesuran" />
                            <div className="pastor-info">
                                <h4>Ravi Jesuran</h4>
                                <span>Senior Pastor</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section id="who-we-are" className="section beliefs-section">
                <div className="container">
                    <div className="section-title scroll-fade-up visible">
                        <span className="subtitle">Our Faith</span>
                        <h2>What We Believe</h2>
                    </div>
                    <div ref={beliefsRef} className="beliefs-grid">
                        <div className={`belief-card scroll-fade-up stagger-1 ${beliefsVisible ? 'visible' : ''}`}>
                            <h3>The Bible</h3>
                            <p>We believe the Bible is the inspired, infallible Word of God and our ultimate authority for faith and practice.</p>
                        </div>
                        <div className={`belief-card scroll-fade-up stagger-2 ${beliefsVisible ? 'visible' : ''}`}>
                            <h3>God</h3>
                            <p>We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit.</p>
                        </div>
                        <div className={`belief-card scroll-fade-up stagger-3 ${beliefsVisible ? 'visible' : ''}`}>
                            <h3>Jesus Christ</h3>
                            <p>We believe in the deity of Jesus Christ, His virgin birth, sinless life, death, resurrection, and coming return.</p>
                        </div>
                        <div className={`belief-card scroll-fade-up stagger-4 ${beliefsVisible ? 'visible' : ''}`}>
                            <h3>Salvation</h3>
                            <p>We believe salvation is by grace alone, through faith alone, in Christ alone.</p>
                        </div>
                        <div className={`belief-card scroll-fade-up stagger-5 ${beliefsVisible ? 'visible' : ''}`}>
                            <h3>The Church</h3>
                            <p>We believe the church is the body of Christ, called to worship, fellowship, and share the Gospel.</p>
                        </div>
                        <div className={`belief-card scroll-fade-up stagger-1 ${beliefsVisible ? 'visible' : ''}`}>
                            <h3>Baptism</h3>
                            <p>We practice believer's baptism by immersion as an outward expression of an inward faith.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our History */}
            <section id="history" className="section history-section">
                <div className="container">
                    <div className="section-title scroll-fade-up visible">
                        <span className="subtitle">Our Story</span>
                        <h2>Our History</h2>
                    </div>
                    <div ref={historyRef} className="timeline">
                        <div className={`timeline-item scroll-fade-left stagger-1 ${historyVisible ? 'visible' : ''}`}>
                            <div className="timeline-year">2011</div>
                            <div className="timeline-content">
                                <h3>A Divine Vision</h3>
                                <p>God gave a vision to Pastor Ravi Jesuran. In obedience to this calling, Apostolic Fire Fellowship Church was established with a small group of believers at Eben School, Tuticorin.</p>
                            </div>
                        </div>
                        <div className={`timeline-item scroll-fade-left stagger-2 ${historyVisible ? 'visible' : ''}`}>
                            <div className="timeline-year">May 2021</div>
                            <div className="timeline-content">
                                <h3>Church Separated & Established</h3>
                                <p>The church was separated and officially established on 9 May 2021. For the next three months, believers gathered and worshiped at Naduvar Narchathi Maiyam.</p>
                            </div>
                        </div>
                        <div className={`timeline-item scroll-fade-left stagger-3 ${historyVisible ? 'visible' : ''}`}>
                            <div className="timeline-year">Sep 2021</div>
                            <div className="timeline-content">
                                <h3>Construction Begins</h3>
                                <p>Land was taken on lease for building the church. Construction work began in September 2021. During the construction period, Sunday worship services were regularly conducted on the same land.</p>
                            </div>
                        </div>
                        <div className={`timeline-item scroll-fade-left stagger-4 ${historyVisible ? 'visible' : ''}`}>
                            <div className="timeline-year">Aug 2022</div>
                            <div className="timeline-content">
                                <h3>Church Dedication</h3>
                                <p>Construction was completed and the church building was dedicated and inaugurated by Pastor M. A. Varghese of Bangalore Bethel AG Church, who conducted the dedication prayer and ribbon-cutting ceremony.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Times & Location */}
            <section id="location" className="section location-section">
                <div className="container">
                    <div
                        ref={locationRef}
                        className={`location-grid scroll-fade-up ${locationVisible ? 'visible' : ''}`}
                    >
                        <div className="location-info">
                            <span className="section-badge">
                                <FaMapMarkerAlt /> Find Us
                            </span>
                            <h2>Times & Location</h2>
                            <div className="times">
                                <h4>Service Times</h4>
                                <ul>
                                    <li><strong>Sunday School:</strong> 9:00 AM</li>
                                    <li><strong>Morning Worship:</strong> 10:15 AM</li>
                                    <li><strong>Wednesday Prayer:</strong> 6:30 PM</li>
                                    <li><strong>Wednesday Bible Study:</strong> 7:00 PM</li>
                                </ul>
                            </div>
                            <div className="address">
                                <h4>Address</h4>
                                <p>
                                    Periyanayagapuram Rd,Tuticorin<br />
                                    Thoothukudi,TamilNadu,South India
                                </p>
                                <a href="tel:+919629629627">(+91) 962-962-9627</a>
                            </div>
                        </div>
                        <div className="location-map">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.789!2d-95.123!3d29.456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDI3JzIxLjYiTiA5NcKwMDcnMjIuOCJX!5e0!3m2!1sen!2sus!4v1234567890"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Church Location"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
