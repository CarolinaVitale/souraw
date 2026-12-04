import React from 'react';
import Hero from '../components/Hero/Hero';
import Carousel from '../components/MenuCarousel/MenuCarousel';
import Illustration from '../components/Illustration/Illustration';
import Ribbon from '../components/Ribbon/Ribbon';
// import HomeStarterFeature from '../components/HomeConversion/HomeStarterFeature';
// import HomePathways from '../components/HomeConversion/HomePathways';
import HomeInstagramFeed from '../components/HomeConversion/HomeInstagramFeed';
import HomePanDeJamon from '../components/HomeConversion/HomePanDeJamon';
import useDecemberInTampa from '../hooks/useDecemberInTampa';
import Founder from '../components/Founder/Founder';
import ChoosingUs from '../components/ChoosingUs/ChoosingUs';

const Home = () => {
    const inDecember = useDecemberInTampa();
    return (
        <>
            <Hero />
            <div id="home-after-hero">
                {inDecember && <HomePanDeJamon />}
                <Ribbon />
            </div>
            <Founder />
            {/* <HomeStarterFeature /> */}
            {/* Pick your path includes Unrushed Lab and Find the little things. */}
            {/* <HomePathways /> */}
            <HomeInstagramFeed />
            <ChoosingUs />
            <Carousel />
            <Illustration />
        </>
    );
};

export default Home;
