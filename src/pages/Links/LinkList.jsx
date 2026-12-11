import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

export default function LinkList({ items, label, numbered = false, startAt = 1 }) {
    return (
        <nav className="souraw-links-list" aria-label={label}>
            {items.map(({ to, href, download, external, title, emphasis, description, icon: Icon, color }, index) => {
                const content = <>
                    {numbered && <span className="souraw-links-number" aria-hidden="true">{String(startAt + index).padStart(2, '0')}</span>}
                    <span className="souraw-links-icon"><Icon aria-hidden="true" /></span>
                    <span className="souraw-links-label"><strong>{emphasis ? <>{title.slice(0, title.indexOf(emphasis))}<span className="souraw-links-emphasis">{emphasis}</span></> : title}</strong><span>{description}</span></span>
                    <FaArrowRight className="souraw-links-arrow" aria-hidden="true" />
                </>;
                const className = `souraw-links-card souraw-links-card--${color}`;
                return to ? <Link key={title} to={to} className={className}>{content}</Link> :
                    <a key={title} href={href} download={download} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className={className}>{content}</a>;
            })}
        </nav>
    );
}
