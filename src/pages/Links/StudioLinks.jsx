import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram } from 'react-icons/fa';
import studioLogo from '../../assets/untamed-studio/studio-logo.png';
import studioBanner from '../../assets/untamed-studio/studio-links-banner.webp';
import '../../styles/journal.css';
import './Links.css';
import LinkList from './LinkList';
import { contactLink, etsyLink } from './sharedLinks';

const destinations = [
    {
        href: 'https://www.instagram.com/souraw.lab/',
        external: true,
        title: 'Instagram',
        description: '@souraw.lab',
        icon: FaInstagram,
        color: 'red',
    },
    contactLink,
    etsyLink,
];

export default function StudioLinks() {
    return (
        <main className="souraw-links-page studio-links-page">
            <img className="studio-links-banner" src={studioBanner}
                alt="SOURAW — digital designs for creative makers" width="3360" height="840" />
            <div className="souraw-links-shell">
                <header className="studio-links-intro">
                    <img className="studio-links-logo" src={studioLogo} alt="" width="1552" height="1590" />
                    <div>
                        <h1>Untamed Studio</h1>
                        <p>Tampa, Florida</p>
                        <p>Paper goods · small runs · custom made</p>
                    </div>
                </header>
                <LinkList items={destinations} label="Untamed Studio links" />
                <div className="souraw-links-outro">
                    <Link className="souraw-links-home" to="/untamed-studio">
                        Explore Untamed Studio <span aria-hidden="true">↗</span>
                    </Link>
                </div>
            </div>
        </main>
    );
}
