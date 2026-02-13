import { Link } from 'react-router-dom';
import { FaHandsHelping, FaPrayingHands, FaUsers, FaChurch } from 'react-icons/fa';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import './Welcome.scss';

const Welcome = () => {
    const [titleRef, titleVisible] = useScrollAnimation();
    const [gridRef, gridVisible] = useScrollAnimation({ threshold: 0.1 });

    const features = [
        {
            icon: <FaChurch />,
            title: 'What We Do',
            description: 'We proudly serve God through our ministries: Weekly outreach to 15 villages, 200 children in Sunday school, feeding 50 elderly people Monday-Friday, and film ministry in villages all week.',
            link: '/about#visitors',
        },
        {
            icon: <FaPrayingHands />,
            title: 'Prayer Requests',
            description: 'Share your prayer requests with our caring community. We believe in the power of prayer.',
            link: '/contact#prayer',
        },
        {
            icon: <FaUsers />,
            title: 'Who We Are',
            description: 'Discover our mission, vision, and the beliefs that guide our faith community.',
            link: '/about#who-we-are',
        },
        {
            icon: <FaHandsHelping />,
            title: 'Get Involved',
            description: 'Find opportunities to serve, connect, and grow with our church family.',
            link: '/ministries',
        },
    ];

    return (
        <section className="welcome">
            <div className="container">
                <div
                    ref={titleRef}
                    className={`section-title scroll-fade-up ${titleVisible ? 'visible' : ''}`}
                >
                    <span className="subtitle">Welcome Home</span>
                    <h2>A Place Where Faith Comes Alive</h2>
                    <p>At Apostolic Fire Fellowship, we believe that everyone deserves to experience the love of Christ in a welcoming, nurturing environment. Whether you're exploring faith for the first time or looking for a church home, you belong here.</p>
                </div>

                <div ref={gridRef} className="welcome-grid">
                    {features.map((feature, index) => (
                        <Link
                            to={feature.link}
                            key={index}
                            className={`welcome-card scroll-fade-up stagger-${index + 1} ${gridVisible ? 'visible' : ''}`}
                        >
                            <div className="card-icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                            <span className="card-link">Learn More →</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Welcome;
