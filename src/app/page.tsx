"use client"

import React, { useCallback, useEffect, useState, useRef } from "react"
import dynamic from "next/dynamic"
import { ChevronUp } from "lucide-react"
import Link from "next/link"
import FeaturesSection from "@/components/login-below/features-section"
import WorkflowSection from "@/components/login-below/workflow"
import SuggestoPromoSection from "@/components/login-below/ebook-promo-section"

const LandingPageHeader = dynamic(() => import("@/components/login-below/landing-header-section"), { ssr: false })
const SocialProofSection = dynamic(() => import("@/components/login-below/social-proof-section"), { ssr: false })
const WordsOnQualifit = dynamic(() => import("@/components/login-below/words-on-qualifit"), { ssr: false })
const OldWayNewWay = dynamic(() => import("@/components/login-below/oldway-newway"), { ssr: false })
const TestimonialsSection = dynamic(() => import("@/components/login-below/testimonials-section"), { ssr: false })
const FAQSection = dynamic(() => import("@/components/login-below/faq-section"), { ssr: false })
// const WhatsInQualifit = dynamic(() => import("@/components/login-below/whats-in-qualifit"), { ssr: false })
const JoinUsSection = dynamic(() => import("@/components/login-below/joinus-section"), { ssr: false })
const FloatingChat = dynamic(() => import("@/components/floating-chat"), { ssr: false })
const OfferPopUp = dynamic(() => import("@/components/offer-modal"), { ssr: false })
const LandingPageFooter = dynamic(() => import("@/components/login-below/landing-page-footer"), { ssr: false })
const EbookPromoSection = dynamic(() => import("@/components/login-below/ebook-promo-section"), { ssr: false })
const ROISection = dynamic(() => import("@/components/login-below/roi-section"), { ssr: false })
const CardSection = dynamic(() => import("@/components/login-below/card-section"), { ssr: false })

const LandingPage = () => {
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const [showNewsletter, setShowNewsletter] = useState(false);
  const [hasShownNewsletter, setHasShownNewsletter] = useState(false);
  const lastScrollTime = useRef(0);
  const [isMobile, setIsMobile] = useState(false);
  const [themeClass, setThemeClass] = useState('');

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  const handleScroll = useCallback(() => {
    const now = Date.now()
    if (now - lastScrollTime.current < 100) return
    lastScrollTime.current = now

    setShowScrollToTop(window.scrollY > window.innerHeight)

    const section = document.getElementById("ebook-section")
    if (section) {
      const sectionTop = section.getBoundingClientRect().top
      if (sectionTop <= window.innerHeight / 2 && !hasShownNewsletter) {
        setShowNewsletter(true)
        setHasShownNewsletter(true)
      }
    }
  }, [hasShownNewsletter])

  useEffect(() => {
    if (typeof window === "undefined") return
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  useEffect(() => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    setIsMobile(isMobile);
  }, []);

  useEffect(() => {
    const hostname = window.location.hostname; // e.g. workfreaks.qualifitapp.com
    const subdomain = hostname.includes('qualifitai.com')
      ? hostname.split('.')[0]
      : 'default';
    setThemeClass(`theme-${subdomain}`);
  }, []);

  return (
    <div className={`relative ${themeClass}`}>
      <LandingPageHeader />
      <CardSection />
      <SocialProofSection />
      <OldWayNewWay />
      {/* <WhatsInQualifit /> */}
      {/* {!isMobile ? <WhyQualifitSection /> : '' } */}
      {/* <WordsOnQualifit /> */}
      <FeaturesSection />
      {/* <BlogSection /> */}
      <SuggestoPromoSection />
      {/* <ROISection /> */}
      <WorkflowSection />
      <TestimonialsSection />
      <FAQSection />
      {/* <JoinUsSection /> */}
      <LandingPageFooter />
      <FloatingChat />


      {showScrollToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-2 right-4 bg-black text-white p-2 rounded-full shadow-lg transition-opacity duration-300 hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
      {showNewsletter && <OfferPopUp />}
    </div>
  )
}

export default LandingPage;
