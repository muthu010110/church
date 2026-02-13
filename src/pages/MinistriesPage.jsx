import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FaChild, FaUsers, FaMapMarkerAlt, FaHeart, FaLanguage } from 'react-icons/fa';
import './MinistriesPage.scss';

const MinistriesPage = () => {
    const location = useLocation();

    // Scroll to section when hash changes
    useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.slice(1));
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        }
    }, [location]);

    const ministries = [
        {
            id: 'children',
            icon: <FaChild />,
            title: "Children's Ministry",
            subtitle: '200+ Children Every Sunday',
            description: "Our dedicated teachers and volunteers ensure that children experience God’s presence in a loving and caring environment. Through Bible stories and wisdom shared in our Sunday School, children are guided to grow in faith, understand God’s Word, and walk in His ways.",
            features: [
                { title: 'Sunday School', description: 'Bible lessons and activities every Sunday morning' },
                { title: 'Kids Choir', description: 'Children learn to worship through joyful songs' },
                { title: 'Bible Stories', description: 'Engaging stories that bring Scripture to life' },
                { title: 'Games & Activities', description: 'Fun-filled learning experiences ' },
            ],
        },
        {
            id: 'youth',
            icon: <FaUsers />,
            title: 'Youth Ministry',
            subtitle: "Building Tomorrow's Leaders",
            description: "Our Youth & Teens Ministry creates a lively and faith-filled space where young people experience God’s presence. Through Bible-based teachings, interactive discussions, and fellowship, they are inspired to grow in faith, gain godly wisdom, and boldly live out God’s Word in their everyday lives.",
            features: [
                { title: 'Youth Fellowship', description: 'Weekly gatherings for teens to connect and grow' },
                { title: 'Bible Study', description: "Deep dive into God's Word for young minds" },
                { title: 'Leadership Training', description: 'Equipping youth to lead in church and community' },
                { title: 'Counseling', description: 'To guide, sustain, and heal through Gods love' },
            ],
        },
        {
            id: 'village',
            icon: <FaMapMarkerAlt />,
            title: 'Village Ministry',
            subtitle: '15 Villages Every Week',
            description: "Every week, our dedicated team visits 15 villages to share the Gospel, conduct prayer meetings, and show films about Jesus. We bring hope and God's love to remote communities who hunger for His Word.",
            features: [
                { title: 'Weekly Outreach', description: 'Regular visits to 15 villages with the Gospel' },
                { title: 'Film Ministry', description: 'Showing Jesus films in villages all week' },
                { title: 'Prayer Meetings', description: 'Gathering villagers for prayer and worship' },
                { title: 'Gospel Distribution', description: 'Sharing Bibles and Christian literature' },
            ],
        },
        {
            id: 'careCell',
            icon: <FaHeart />,
            title: 'Care Cell Ministry',
            subtitle: 'Prayer Fellowship',
            description: "Our Care Cell Meetings are held in believers’ homes to experience God’s presence through prayer, fellowship, and the sharing of God’s Word. These gatherings help strengthen faith, build loving relationships, and encourage one another to grow spiritually while caring for each other in Christ’s love.",
            features: [
                { title: 'Home Visits', description: "An outreach where we visit believers's homes to pray" },
                { title: 'House of Prayer', description: "Seek experience God's presence through prayer and fellowship" },
                { title: 'Prayer Support', description: 'Spiritual encouragement and prayer' },
                { title: 'Acts Fellowship', description: 'Growing together in love and unity just as the early church did' },
            ],
        },
        {
            id: 'hindi',
            icon: <FaLanguage />,
            title: 'Hindi Ministry',
            subtitle: 'Reaching Hindi-Speaking Communities',
            description: "Our Hindi ministry reaches out to Hindi-speaking people in our region. Through worship services, Bible studies, and fellowship in Hindi, we ensure that they find real love and hope in Jesus Christ",
            features: [
                { title: 'Hindi Worship', description: 'Worship services conducted in Hindi' },
                {
                    title: 'House visit', description: " An outreach where we visit believers's homes to pray"
                },
                { title: 'Hindi Fellowship', description: 'Strengthening there faith and growing together in christ' },
                { title: 'Gospel Ministry', description: 'Teaching the gospel to transform hearts and lives' },
            ],
        },
    ];

    return (
        <main className="ministries-page">
            {/* Hero Section */}
            <section className="page-hero">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1>Our Ministries</h1>
                    <p>Serving God and Community Through Various Ministries</p>
                </div>
            </section>

            {/* All Ministries */}
            {ministries.map((ministry, index) => (
                <section
                    key={ministry.id}
                    id={ministry.id}
                    className={`ministry-section ${index % 2 === 1 ? 'alt-bg' : ''}`}
                >
                    <div className="container">
                        <div className="ministry-header">
                            <div className="ministry-icon">{ministry.icon}</div>
                            <h2>{ministry.title}</h2>
                            <span className="ministry-subtitle">{ministry.subtitle}</span>
                            <p className="ministry-description">{ministry.description}</p>
                        </div>

                        <div className="features-grid">
                            {ministry.features && ministry.features.map((feature, idx) => (
                                <div key={idx} className="feature-card">
                                    <div className="feature-number">{String(idx + 1).padStart(2, '0')}</div>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            ))}

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <h2>Ready to Get Involved?</h2>
                    <p>We'd love to help you find the right ministry for you and your family.</p>
                    <a href="/contact" className="btn-primary">Contact Us Today</a>
                </div>
            </section>
        </main>
    );
};

export default MinistriesPage;
