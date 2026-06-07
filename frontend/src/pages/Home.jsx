import React from 'react';
import Hero from '../components/Explore/Hero';
import VideoShowcase from '../components/Explore/VideoShowcase';
import FeatureShowcase from '../components/Explore/FeatureShowcase';

const Home = () => {
    return (
        <div className="space-y-20 -mt-10">
            <Hero />
            <VideoShowcase />
            <FeatureShowcase />
        </div>
    );
};

export default Home;
