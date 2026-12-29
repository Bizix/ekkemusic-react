import React from 'react';
import { Link } from 'react-router-dom';
import { bookingInfo, footerLinks, newsletterConfig } from './siteData';

function Footer() {
  return (
    <footer id="footer_container">
      <div className="footer">
        <div className="footer_prompt">
          <span>Ekke</span>
        </div>

        <nav className="footer_nav" aria-label="Footer">
          {footerLinks.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>

        {newsletterConfig.actionUrl ? (
          <div className="footer_actions">
            <Link className="footer_list_link" to={bookingInfo.listHref}>
              Get updates
            </Link>
          </div>
        ) : null}

        <div className="footer_mobile_meta">
          <p>&copy; {new Date().getFullYear()} HTOP2</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
