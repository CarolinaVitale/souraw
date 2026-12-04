import React from "react";
import { Link } from "react-router-dom";
import { panDeJamon } from "../../data/products";
import useInViewOnce from "../../hooks/useInViewOnce";
import JournalMasthead from "../JournalMasthead/JournalMasthead";
import JournalMarker from "../JournalMarker/JournalMarker";
import "./HomePanDeJamon.css";

const ingredients = ["400 g ham", "150 g bacon", "Olives", "Raisins", "100% sourdough"];

export default function HomePanDeJamon() {
    const [photosRef, photosInView] = useInViewOnce();
    const [copyRef, copyInView] = useInViewOnce();

    return (
        <section className="home-jamon" aria-labelledby="home-jamon-title">
            <JournalMasthead left="New on the counter" center="Holiday special" right="December only" />

            <div className="home-jamon-layout">
                <div ref={photosRef} className={`home-jamon-photos journal-reveal ${photosInView ? "is-inview" : ""}`}>
                    <figure className="home-jamon-loaf journal-polaroid journal-polaroid--plain journal-polaroid--tilt-right journal-polaroid--yellow-tape" style={{ "--rd": "0.18s" }}>
                        <img src={panDeJamon.secondImage} width="1000" height="1250" alt="Whole pan de jamón cooling on a rack" loading="lazy" />
                    </figure>
                    <figure className="home-jamon-slice journal-polaroid journal-polaroid--tilt-left">
                        <img src={panDeJamon.catalogImage} width="1122" height="1402" alt="Slice of pan de jamón showing the spiral filling" loading="lazy" />
                        <figcaption>the spiral is the best part</figcaption>
                    </figure>
                    <span className="home-jamon-new reveal-up" style={{ "--rd": "0.3s" }}>NEW</span>
                </div>

                <div ref={copyRef} className={`home-jamon-copy journal-reveal ${copyInView ? "is-inview" : ""}`}>
                    <p className="home-jamon-hand reveal-up">a little piece of home ♡</p>
                    <h2 id="home-jamon-title" className="reveal-up" style={{ "--rd": "0.1s" }}>
                        <span>PAN DE </span><JournalMarker>JAMÓN.</JournalMarker>
                    </h2>
                    <p className="home-jamon-description reveal-up" style={{ "--rd": "0.2s" }}>
                        Venezuela's Christmas tradition, now with real sourdough. Ham, bacon, olives &amp; raisins, rolled by hand.
                    </p>
                    <ul className="home-jamon-ingredients reveal-up" style={{ "--rd": "0.28s" }}>
                        {ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}
                    </ul>
                    <div className="home-jamon-actions reveal-up" style={{ "--rd": "0.36s" }}>
                        <strong>${panDeJamon.priceUSD}</strong>
                        <Link className="home-jamon-order" to={`/orders/sourdough#${panDeJamon.id}`}>
                            ORDER NOW <span aria-hidden="true">↗</span>
                        </Link>
                    </div>
                    <p className="home-jamon-hand home-jamon-signoff reveal-up" style={{ "--rd": "0.44s" }}>
                        — only in December, while the oven allows
                    </p>
                </div>
            </div>
        </section>
    );
}
