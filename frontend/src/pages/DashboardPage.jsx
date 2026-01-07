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
import { Layout } from 'lucide-react'

export default function Dashboard() {
  return (
  <>

  <LenisScroll />
    <div>
      <h1>Hello this is Dashboard page</h1>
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
