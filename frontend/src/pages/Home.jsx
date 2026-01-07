import React from 'react'
import Navbar from '../components/homePageComponents/Navbar'
import LenisScroll from '../components/homePageComponents/LenisScroll'
import HeroSection from '../sections/HeroSection'
import FeaturesSection from '../sections/FeaturesSection'
import TestimonialSection from '../sections/TestimonialSection'
import PricingSection from '../sections/PicingSection'
import ContactSection from '../sections/ContactSection'
import CTASection from '../sections/CTASection'
import Footer from '../components/homePageComponents/Footer'

export default function Home() {
  return (
  <>
  <LenisScroll />
    <div>
      <h1>Hello this is home page</h1>
    </div>
    <Navbar />
    <HeroSection />
    <FeaturesSection />
    <TestimonialSection />
    <PricingSection />
    <ContactSection />
    <CTASection />
    <Footer />

  </>
  )
}
