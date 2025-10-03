import AboutHero from './components/Hero';
import React from 'react';
import Vision from './components/Vision';
import Activities from './components/Activities';

const AboutPage: React.FC = () => {
  return (
    <>
    <AboutHero/>
    <Activities/>
    <Vision/>
      
    </>
  );
}

export default AboutPage;
