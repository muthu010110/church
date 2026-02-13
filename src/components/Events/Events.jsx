import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaArrowRight, FaPlay } from 'react-icons/fa';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import './Events.scss';

const Events = () => {
    const [announcementsRef, announcementsVisible] = useScrollAnimation();
    const [sermonsRef, sermonsVisible] = useScrollAnimation();

    const announcements = [
        {
            date: 'Feb 14, 2026',
            title: 'Pastoral Anniversary Celebration',
            description: 'Join us as we celebrate Pastor Ravi and Sister Grace on their anniversary at 3:30 PM.',
        },
        {
            date: 'Feb 21, 2026',
            title: 'Youth Revival Weekend',
            description: 'A special weekend of worship, games, and spiritual growth for our young people.',
        },
        {
            date: 'Mar 01, 2026',
            title: "Women's Fellowship Brunch",
            description: 'Ladies, join us for a morning of fellowship, food, and faith-building together.',
        },
    ];

    const recentSermons = [
        {
            date: 'Feb 02, 2026',
            title: 'Walking in Faith - Part 3',
            speaker: 'Pastor Ravi Jesuran',
            scripture: '1 Samuel 17:45-47',
        },
        {
            date: 'Jan 26, 2026',
            title: 'The Power of Prayer',
            speaker: 'Pastor Ravi Jesuran',
            scripture: 'James 5:13-18',
        },
    ];

    return (
        <section className="events">
            <div className="container">
                <div className="events-grid">
                    <div
                        ref={announcementsRef}
                        className={`announcements-section scroll-fade-up ${announcementsVisible ? 'visible' : ''}`}
                    >
                        <div className="section-header">
                            <h2>Latest Announcements</h2>
                            <Link to="/events" className="view-all">
                                View All <FaArrowRight />
                            </Link>
                        </div>
                        <div className="announcements-list">
                            {announcements.map((item, index) => (
                                <div key={index} className={`announcement-card stagger-${index + 1} ${announcementsVisible ? 'visible' : ''}`}>
                                    <div className="announcement-date">
                                        <FaCalendarAlt />
                                        <span>{item.date}</span>
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div
                        ref={sermonsRef}
                        className={`sermons-section scroll-fade-up stagger-2 ${sermonsVisible ? 'visible' : ''}`}
                    >
                        <div className="section-header">
                            <h2>Recent Messages</h2>
                            <Link to="/sermons" className="view-all">
                                View All <FaArrowRight />
                            </Link>
                        </div>
                        <div className="sermons-list">
                            {recentSermons.map((sermon, index) => (
                                <div key={index} className="sermon-card">
                                    <div className="sermon-play">
                                        <FaPlay />
                                    </div>
                                    <div className="sermon-content">
                                        <span className="sermon-date">{sermon.date}</span>
                                        <h3>{sermon.title}</h3>
                                        <p className="sermon-info">
                                            <span>{sermon.speaker}</span>
                                            <span className="divider">•</span>
                                            <span>{sermon.scripture}</span>
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-watch-live"
                        >
                            <FaPlay /> Watch Live on Sundays
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Events;
