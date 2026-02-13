import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaBars, FaTimes, FaChevronDown, FaPlay, FaHeart } from 'react-icons/fa';
import './Navbar.scss';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu and reset dropdown when navigating
  const closeMenu = () => {
    setIsOpen(false);
    setActiveDropdown(null);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    {
      name: 'About',
      path: '/about',
      dropdown: [
        { name: 'First Time Visitors', path: '/about#visitors' },
        { name: 'Meet the Pastor', path: '/about#pastor' },
        { name: 'Who We Are', path: '/about#who-we-are' },
        { name: 'Times & Location', path: '/about#location' },
      ],
    },
    {
      name: 'Ministries',
      path: '/ministries',
      dropdown: [
        { name: "Children's Ministry", path: '/ministries#children' },
        { name: 'Youth Ministry', path: '/ministries#youth' },
        { name: 'Village Ministry', path: '/ministries#village' },
        { name: 'Care Cell', path: '/ministries#careCell' },
        { name: 'Hindi Ministry', path: '/ministries#hindi' },
      ],
    },
    { name: 'Contact', path: '/contact' },
  ];

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">✝</span>
          <div className="logo-text">
            <span className="church-name">Apostolic Fire</span>
            <span className="church-subtitle">Fellowship</span>
          </div>
        </Link>

        <nav className={`navbar-nav ${isOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            {navLinks.map((link, index) => (
              <li
                key={index}
                className={`nav-item ${link.dropdown ? 'has-dropdown' : ''}`}
                onMouseEnter={() => link.dropdown && setActiveDropdown(index)}
                onMouseLeave={() => link.dropdown && setActiveDropdown(null)}
              >
                {link.dropdown ? (
                  <>
                    <button
                      className="nav-link dropdown-toggle"
                      onClick={() => toggleDropdown(index)}
                    >
                      {link.name}
                      <FaChevronDown className="dropdown-icon" />
                    </button>
                    <ul className={`dropdown-menu ${activeDropdown === index ? 'active' : ''}`}>
                      {link.dropdown.map((item, idx) => (
                        <li key={idx}>
                          <Link to={item.path} onClick={closeMenu}>
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <NavLink
                    to={link.path}
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    {link.name}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-actions">
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="btn-watch">
            <FaPlay /> Watch Live
          </a>
          <Link to="/donate" className="btn-give">
            <FaHeart /> Give
          </Link>
        </div>


        <button
          className="navbar-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
