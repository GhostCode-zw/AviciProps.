import React from 'react';
import MediaSection from './MediaSection';
import CoreValues from './CoreValues';
import Footer from './Footer';
import Navbar from './Navbar';
import WhoWeAre from './WhoWeAre';
import StatsCounter from './StatsCounter';


function About() {
    return (
        <div>
            <Navbar />
            <WhoWeAre />
            <StatsCounter />
            <CoreValues />
            <MediaSection />
            <Footer />

        </div>

    )
}

export default About;
