import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import LogoImg from '../assets/logo.jpg';
import '../styles/Navbar.css';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/team', label: 'Our team' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Insights' }
];

const workLinks = [
  { to: '/our-work', label: 'All Work' },
  { to: '/our-work/graphic-design', label: 'Graphic Design' },
  { to: '/our-work/client-designs', label: 'Client Designs' },
  { to: '/our-work/web-projects', label: 'Web Projects' },
  { to: '/our-work/reels-videos', label: 'Reels & Videos' }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isWorkOpen, setIsWorkOpen] = useState(false);
  const { pathname } = useLocation();
  const isWorkActive = pathname.startsWith('/our-work');
  const closeNavigation = () => {
    setIsOpen(false);
    setIsWorkOpen(false);
  };

  useEffect(() => {
    document.body.classList.toggle('menu-open', isOpen);
    return () => document.body.classList.remove('menu-open');
  }, [isOpen]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setIsWorkOpen(false);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className={`site-header${isOpen ? ' menu-is-open' : ''}`}>
      <nav className="site-nav container" aria-label="Main navigation">
        <Link to="/" className="site-brand" onClick={closeNavigation} aria-label="ByteFlow Ltd home">
          <img src={LogoImg} alt="" className="site-brand-mark" />
          <span className="site-brand-copy">
            <strong>ByteFlow<span> Ltd</span></strong>
            <small>Engineering digital success</small>
          </span>
        </Link>

        <button
          type="button"
          className="nav-menu-toggle"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`site-nav-panel${isOpen ? ' is-open' : ''}`} id="primary-navigation">
          <div className="mobile-nav-intro">
            <span className="eyebrow"><span className="eyebrow-dot" /> ByteFlow Ltd</span>
            <h2>Explore our work.</h2>
            <p>Creative design, technology, and visual storytelling.</p>
          </div>
          <div className="site-nav-links">
            {links.map((link) => (
              <React.Fragment key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => `site-nav-link${isActive ? ' is-active' : ''}`}
                  onClick={closeNavigation}
                >
                  {link.label}
                </NavLink>
                {link.to === '/services' && (
                  <div className={`site-nav-work-group${isWorkOpen ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      className={`site-nav-link site-nav-work-toggle${isWorkActive ? ' is-active' : ''}`}
                      onClick={() => setIsWorkOpen((open) => !open)}
                      aria-expanded={isWorkOpen}
                      aria-controls="our-work-menu"
                    >
                      OUR WORK <ChevronDown size={15} aria-hidden="true" />
                    </button>
                    <div className="site-nav-work-menu" id="our-work-menu">
                      {workLinks.map((workLink) => (
                        <NavLink
                          key={workLink.to}
                          to={workLink.to}
                          className={({ isActive: linkIsActive }) => `site-nav-work-link${linkIsActive ? ' is-active' : ''}`}
                          onClick={closeNavigation}
                        >
                          {workLink.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          <Link to="/contact" className="site-nav-cta" onClick={closeNavigation}>
            Start a project <ArrowUpRight size={16} />
          </Link>
        </div>
      </nav>
      {isOpen && <button className="nav-backdrop" onClick={closeNavigation} aria-label="Close navigation" />}
    </header>
  );
};

export default Navbar;
