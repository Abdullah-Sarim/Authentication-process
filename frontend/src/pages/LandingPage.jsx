import React from "react";
import Navbar from "../components/homePageComponents/Navbar";
import LenisScroll from "../components/homePageComponents/LenisScroll";
import HeroSection from "../sections/HeroSection";
import FeaturesSection from "../sections/FeaturesSection";
import TestimonialSection from "../sections/TestimonialSection";
import PricingSection from "../sections/PicingSection";
import ContactSection from "../sections/ContactSection";
import CTASection from "../sections/CTASection";
import Footer from "../components/homePageComponents/Footer";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <PageWrapper>
        <LenisScroll />
        <Navbar />
        <HeroSection />
        <FeaturesSection />
        <TestimonialSection />
        <PricingSection />
        <ContactSection />
        <CTASection />
        <Footer />
      </PageWrapper>
    </>
  );
};

export default LandingPage;
