import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import youthImage from '../../assets/images/youth-ministry.png';
import adultImage from '../../assets/images/adult-ministry.png';
import './Ministries.scss';

const Ministries = () => {
    const [titleRef, titleVisible] = useScrollAnimation();
    const [gridRef, gridVisible] = useScrollAnimation({ threshold: 0.1 });

    const ministries = [
        {
            title: "Children's Ministry",
            subtitle: '200+ Children Every Sunday',
            description: "Our dedicated teachers and volunteers ensure that children experience God's presence in a loving and caring environment. Through Bible stories and wisdom shared in our Sunday School.",
            image: youthImage,
            link: '/ministries#children',
            features: ['Sunday School', 'Kids Choir', 'Bible Stories', 'Games & Activities'],
        },
        {
            title: 'Youth Ministry',
            subtitle: "Building Tomorrow's Leaders",
            description: "Our Youth & Teens Ministry creates a lively and faith-filled space where young people experience God's presence and grow in godly wisdom.",
            image: adultImage,
            link: '/ministries#youth',
            features: ['Youth Fellowship', 'Bible Study', 'Leadership Training', 'Counseling'],
        },
    ];

    return (
        <section className="ministries">
            <div className="container">
                <div
                    ref={titleRef}
                    className={`section-title scroll-fade-up ${titleVisible ? 'visible' : ''}`}
                >
                    <span className="subtitle">Our Ministries</span>
                    <h2>Growing Together in Faith</h2>
                    <p>Discover our vibrant ministries dedicated to nurturing faith across all generations.</p>
                </div>

                <div ref={gridRef} className="ministries-grid">
                    {ministries.map((ministry, index) => (
                        <div
                            key={index}
                            className={`ministry-card scroll-scale-in stagger-${index + 1} ${gridVisible ? 'visible' : ''}`}
                        >
                            <div className="card-image">
                                <img src={ministry.image} alt={ministry.title} />
                                <div className="image-overlay"></div>
                            </div>
                            <div className="card-content">
                                <span className="card-subtitle">{ministry.subtitle}</span>
                                <h3>{ministry.title}</h3>
                                <p>{ministry.description}</p>
                                <ul className="features-list">
                                    {ministry.features.map((feature, idx) => (
                                        <li key={idx}>{feature}</li>
                                    ))}
                                </ul>
                                <Link to={ministry.link} className="card-link">
                                    Learn More <FaArrowRight />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Ministries;
