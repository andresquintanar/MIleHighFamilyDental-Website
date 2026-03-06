import React from 'react';
import Hero from '../components/home/Hero';
import ServicesGrid from '../components/home/ServicesGrid';
import InsuranceSection from '../components/home/InsuranceSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import ContactInfo from '../components/home/ContactInfo';

const Home: React.FC = () => {
    return (
        <>
            <Hero />
            <ServicesGrid />
            <InsuranceSection />
            <WhyChooseUs />
            <ContactInfo />
        </>
    );
};

export default Home;
