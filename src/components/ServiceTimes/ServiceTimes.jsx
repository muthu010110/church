import { Link } from 'react-router-dom';
import { FaClock, FaMapMarkerAlt, FaPhone, FaDirections } from 'react-icons/fa';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import './ServiceTimes.scss';

const ServiceTimes = () => {
    const [timesRef, timesVisible] = useScrollAnimation();
    const [locationRef, locationVisible] = useScrollAnimation();

    const services = [
        {
            day: 'Sunday',
            times: [
                { name: 'Sunday School', time: '9:00 AM' },
                { name: 'Morning Worship', time: '10:15 AM' },
            ],
        },
        {
            day: 'Wednesday',
            times: [
                { name: 'Prayer Meeting', time: '6:30 PM' },
                { name: 'Bible Study', time: '7:00 PM' },
            ],
        },
    ];

    return (
        <section className="service-times">
            <div className="container">
                <div className="service-grid">
                    <div
                        ref={timesRef}
                        className={`times-section scroll-fade-left ${timesVisible ? 'visible' : ''}`}
                    >
                        <div className="section-header">
                            <FaClock className="section-icon" />
                            <h2>Service Times</h2>
                        </div>
                        <div className="times-grid">
                            {services.map((service, index) => (
                                <div key={index} className="day-card">
                                    <h3>{service.day}</h3>
                                    <ul>
                                        {service.times.map((item, idx) => (
                                            <li key={idx}>
                                                <span className="service-name">{item.name}</span>
                                                <span className="service-time">{item.time}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div
                        ref={locationRef}
                        className={`location-section scroll-fade-right ${locationVisible ? 'visible' : ''}`}
                    >
                        <div className="section-header">
                            <FaMapMarkerAlt className="section-icon" />
                            <h2>Location</h2>
                        </div>
                        <div className="location-info">
                            <div className="address">
                                <p className="street">Periyanayagapuram Rd,Tuticorin</p>
                                <p className="city">Thoothukudi,TamilNadu,South India</p>
                            </div>
                            <div className="contact">
                                <a href="tel:+919629629627" className="phone">
                                    <FaPhone /> (+91) 962-962-9627
                                </a>
                            </div>
                            <Link to="/about#location" className="btn-directions">
                                <FaDirections /> Get Directions
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceTimes;
