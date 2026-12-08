import React from 'react';
import { usePageMeta } from '../context/RouterContext';
import { HeroSection } from '../components/home/HeroSection';
import { ChallengesAndCapabilities } from '../components/home/ChallengesAndCapabilities';
import { EquipmentAndIndustries } from '../components/home/EquipmentAndIndustries';
import { ProcessPortfolioAndTrust } from '../components/home/ProcessPortfolioAndTrust';
import { FinalEnquirySection } from '../components/FinalEnquirySection';

export const HomePage: React.FC = () => {
  usePageMeta(
    'Kestrel Crane & Lift – Crane Rental & Heavy Lifting Services',
    'Professional crane rental and heavy lifting solutions for construction, industrial machinery moving, structural installation, warehouse material handling, and infrastructure projects.'
  );

  return (
    <>
      <HeroSection />
      <ChallengesAndCapabilities />
      <EquipmentAndIndustries />
      <ProcessPortfolioAndTrust />
      <FinalEnquirySection />
    </>
  );
};
