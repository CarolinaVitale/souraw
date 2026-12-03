import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram } from 'react-icons/fa';
import JournalMarker from '../../components/JournalMarker/JournalMarker';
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
        <main className="souraw-links-page">
            <div className="souraw-links-shell">
                <header className="souraw-links-intro">
                    <h1>Untamed<br /><JournalMarker>Studio.</JournalMarker></h1>
                    <div className="souraw-links-intro-note">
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
