import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaShoppingBag, FaHeart } from 'react-icons/fa';
import BrandSticker from '../../components/BrandSticker/BrandSticker';
import '../../styles/journal.css';
import './Links.css';
import LinkList from './LinkList';
import pageTitle from './pageTitle.json';
import { etsyLink, contactLink } from './sharedLinks';
import JournalMasthead from '../../components/JournalMasthead/JournalMasthead';
import JournalMarker from '../../components/JournalMarker/JournalMarker';
import useInViewOnce from '../../hooks/useInViewOnce';
import { AMAZON_STOREFRONT_URL } from '../../data/amazonStorefront';

const destinations = [
    { ...etsyLink, title: 'Bakery label & packaging templates', emphasis: undefined, description: 'Editable in Canva · instant download' },
    { to: '/orders', title: 'Order sourdough', description: 'Fresh bread in Tampa', icon: FaShoppingBag, color: 'red' },
    { href: AMAZON_STOREFRONT_URL, external: true, title: 'Amazon Storefront', description: 'The tools & little things we love.', icon: FaHeart, color: 'yellow' },
];

const munbynLinks = [
    { href: 'https://munbyn.biz/4jaYFoR', title: 'Shop MUNBYN', code: 'MUNBYNAM' },
    { href: 'https://munbyn.biz/3X28EEd', title: '403B printer on Amazon', code: 'MUNPRINT' },
    { href: 'https://munbyn.biz/4zro5V9', title: 'Thermal labels on Amazon' },
];

export default function Links() {
    const [introRef, introInView] = useInViewOnce({ rootMargin: '0px' });

    useEffect(() => {
        document.title = pageTitle;
        return () => {
            document.title = '';
        };
    }, []);

    return (
        <main className="souraw-links-page">
            <div className="souraw-links-shell">
                <JournalMasthead
                    className="souraw-links-masthead"
                    left="THE SOURAW EDIT"
                    center=""
                    right="GOOD THINGS, GATHERED."
                />

                <header ref={introRef} className={`souraw-links-intro journal-reveal ${introInView ? 'is-inview' : ''}`}>
                    <h1 className="reveal-up">Your daily<br />dose of <JournalMarker>SOURAW.</JournalMarker></h1>
                    <div className="souraw-links-intro-note reveal-up" style={{ '--rd': '0.15s' }}>
                        <p>Bread, finds &amp; good things.<br />A little bit of everything. All in one place.</p>
                        <BrandSticker name="coffeeBreak" className="souraw-links-intro-sticker" eager />
                    </div>
                </header>

                <LinkList items={destinations} label="Explore SOURAW" numbered />

                <section className="souraw-links-feature" aria-labelledby="munbyn-title">
                    <h2 id="munbyn-title">MUNBYN</h2>
                    <p>Thermal label printer &amp; labels</p>
                    <ul>
                        {munbynLinks.map(({ href, title, code }) => (
                            <li key={href}>
                                <a href={href} target="_blank" rel="noopener noreferrer">
                                    <strong>{title}</strong>
                                    {code && <span>10% off with <b className="souraw-links-code">{code}</b></span>}
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>

                <LinkList items={[contactLink]} label="Save SOURAW" numbered startAt={destinations.length + 1} />

                <section className="souraw-links-social" aria-labelledby="souraw-social-title">
                    <h2 id="souraw-social-title">Follow the good stuff</h2>
                    <div className="souraw-links-social-grid">
                        <a href="https://www.instagram.com/souraw.us" target="_blank" rel="noopener noreferrer">
                            <FaInstagram aria-hidden="true" /><span><strong>Instagram</strong><span>@souraw.us</span></span><span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </section>
                <div className="souraw-links-outro">
                    <Link className="souraw-links-home" to="/">Explore the whole SOURAW world <span aria-hidden="true">↗</span></Link>
                </div>
                <p className="souraw-links-signoff">untamed • unrushed • unapologetic</p>
            </div>
        </main>
    );
}
