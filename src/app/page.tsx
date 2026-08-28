"use client";

import { useCallback, useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import ChatIcon from "@/assets/Chat-icon-Qualifit.png";

const LandingPageHeader = dynamic(() => import("@/components/login-below/landing-header-section"), { ssr: false })
const SocialProofSection = dynamic(() => import("@/components/login-below/social-proof-section"), { ssr: false });
const OldWayNewWay = dynamic(() => import("@/components/login-below/oldway-newway"), { ssr: false });
const TestimonialsSection = dynamic(() => import("@/components/login-below/testimonials-section"), { ssr: false });
const FAQSection = dynamic(() => import("@/components/login-below/faq-section"), { ssr: false });
const LandingPageFooter = dynamic(() => import("@/components/login-below/landing-page-footer"), { ssr: false });
const CardSection = dynamic(() => import("@/components/login-below/card-section"), { ssr: false });
const FeaturesSection = dynamic(() => import("@/components/login-below/features-section"), { ssr: false });
const WorkflowSection = dynamic(() => import("@/components/login-below/workflow"), { ssr: false });
const SuggestoPromoSection = dynamic(() => import("@/components/login-below/ebook-promo-section"), { ssr: false });
const PricingSection = dynamic(() => import("@/components/login-below/pricing-section"), { ssr: false });
const LoginChatCard = dynamic(() => import("@/components/login-chat-card"), { ssr: false });
const CounterSection = dynamic(() => import("@/components/login-below/CounterSection"), { ssr: false });

const LandingPage = () => {
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const [showNewsletter, setShowNewsletter] = useState(false);
  const [hasShownNewsletter, setHasShownNewsletter] = useState(false);
  const lastScrollTime = useRef(0);
  const [themeClass, setThemeClass] = useState("");

  // Floating Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  const toggleChat = useCallback(() => {
    setIsChatOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (chatRef.current && !chatRef.current.contains(event.target as Node)) {
        setIsChatOpen(false);
      }
    };

    if (isChatOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isChatOpen]);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScroll = useCallback(() => {
    const now = Date.now();
    if (now - lastScrollTime.current < 100) return;
    lastScrollTime.current = now;

    setShowScrollToTop(window.scrollY > window.innerHeight);

    const section = document.getElementById("ebook-section");
    if (section) {
      const sectionTop = section.getBoundingClientRect().top;
      if (sectionTop <= window.innerHeight / 2 && !hasShownNewsletter) {
        setShowNewsletter(true);
        setHasShownNewsletter(true);
      }
    }
  }, [hasShownNewsletter]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);


  useEffect(() => {
    const scrollToHash = () => {
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      if (!hash) return;

      const sectionId = hash.slice(1);
      const target = document.getElementById(sectionId);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      }
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return (
    <div className={`relative min-h-screen overflow-x-hidden lg:overflow-x-visible`}>
      <LandingPageHeader />
      <SocialProofSection />
      <CardSection />
      {/* <OldWayNewWay /> */}
      <FeaturesSection />
      <SuggestoPromoSection />
      <WorkflowSection />
      <CounterSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <LandingPageFooter />

      {/* Floating Chat + ScrollToTop */}
      <div className="fixed bottom-4 right-4 flex flex-col items-end gap-3 z-50">
        {/* Chat Toggle Button */}
        {!isChatOpen && (
          <motion.button
            key="chat-toggle"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={toggleChat}
            className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all bg-white"
            aria-label="Open Innfo Assistant chat"
          >
            <Image
              src={ChatIcon || "/placeholder.svg"}
              alt="Innfo Assistant"
              width={60}
              height={60}
              className="w-14 h-14"
              priority
            />
          </motion.button>
        )}

        {/* Chat Panel */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              key="chat-panel"
              ref={chatRef}
              className="
                fixed bottom-20 right-2
                w-[90vw] sm:w-[350px] md:w-[380px] 
                max-w-sm z-50
              "
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <LoginChatCard onClose={toggleChat} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll to Top Button */}
        <AnimatePresence>
          {showScrollToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              className="bg-[#5c0c99] hover:bg-[#5c0c99]/90 text-white p-3 sm:p-4 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#5c0c99] focus:ring-opacity-50 active:scale-95 transform min-w-[48px] min-h-[48px] sm:min-w-[52px] sm:min-h-[52px]"
              aria-label="Scroll to top"
            >
              <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};

export default LandingPage;
