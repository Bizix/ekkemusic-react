import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import ActionLink from './ActionLink';
import { platformIcons } from './PillLinks';
import Logo from '../images/Ekke_Logo-216.png';
import { headerCopy, musicLink, navItems, socialLinks } from './siteData';

function Header() {
  const [isMobileCollapsed, setIsMobileCollapsed] = useState(false);
  const navRef = useRef(null);
  const socialRef = useRef(null);

  useEffect(() => {
    function syncCollapsedState() {
      // On phones only the nav row sticks; the rest is collapsed once it is behind the nav.
      setIsMobileCollapsed(
        window.innerWidth <= 720 &&
          socialRef.current.getBoundingClientRect().bottom <=
            navRef.current.getBoundingClientRect().bottom
      );
    }

    syncCollapsedState();
    window.addEventListener('scroll', syncCollapsedState, { passive: true });
    window.addEventListener('resize', syncCollapsedState);

    return () => {
      window.removeEventListener('scroll', syncCollapsedState);
      window.removeEventListener('resize', syncCollapsedState);
    };
  }, []);

  return (
    <header className={`site-header${isMobileCollapsed ? ' site-header--collapsed' : ''}`}>
      <div className="header_container">
        <Link className="brand" to="/" aria-label={headerCopy.brandLabel} inert={isMobileCollapsed}>
          <span className="brand_mark">
            <img src={Logo} alt={headerCopy.logoAlt} />
          </span>
          <div className="brand_copy">
            <span>{headerCopy.brand}</span>
          </div>
        </Link>

        <nav className="navbar_container" aria-label={headerCopy.navLabel} ref={navRef}>
          <ul className="links">
            {navItems.map((item) => (
              <li className="link" key={item.label}>
                <NavLink to={item.href} className={({ isActive }) => (isActive ? 'active' : '')}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="link">
              <ActionLink href={musicLink}>{headerCopy.listen}</ActionLink>
            </li>
          </ul>
        </nav>

        <div
          className="socialMedia"
          aria-label={headerCopy.socialLabel}
          ref={socialRef}
          inert={isMobileCollapsed}
        >
          {socialLinks.map((link) => (
            <ActionLink key={link.id} href={link.href} aria-label={link.label}>
              <FontAwesomeIcon icon={platformIcons[link.id]} />
            </ActionLink>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;
