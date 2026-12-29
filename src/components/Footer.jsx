import React from 'react';
import ActionLink from './ActionLink';
import { footerCopy, footerLinks, headerCopy, joinListAction, newsletterConfig } from './siteData';

function Footer() {
  return (
    <footer id="footer_container">
      <div className="footer">
        <div className="footer_prompt">
          <span>{headerCopy.brand}</span>
        </div>

        <nav className="footer_nav" aria-label={footerCopy.navLabel}>
          {footerLinks.map((item) => (
            <ActionLink key={item.href} href={item.href}>
              {item.label}
            </ActionLink>
          ))}
        </nav>

        {newsletterConfig.actionUrl ? (
          <div className="footer_actions">
            <ActionLink className="footer_list_link" href={joinListAction.href}>
              {footerCopy.updates}
            </ActionLink>
          </div>
        ) : null}

        <div className="footer_mobile_meta">
          <p>
            &copy; {new Date().getFullYear()} {footerCopy.owner}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
