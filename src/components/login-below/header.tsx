"use client"
import { useState, useEffect } from "react"
import type React from "react"

import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Download } from "lucide-react"
import { Button } from "../ui/button"
import { AnimatePresence, motion } from "framer-motion"
import logo from "@/assets/innfo-logo.png"

export default function Header() {
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isResourcesOpen, setIsResourcesOpen] = useState(false)
  const [showBanner, setShowBanner] = useState(true)

  const navigationItems = [
    { name: "Features", href: "#features" },
    { name: "Why us?", href: "#why-innfo" },
    { name: "Pricing", href: "#PricingSection" },
    { name: "FAQ", href: "#faq" },
    { name: "Affiliate Program", href: "/affiliate-program" },
  ]

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return
    e.preventDefault()
    const sectionId = href.replace("#", "")
    if (window.location.pathname === "/") {
      const target = document.getElementById(sectionId)
      if (target) {
        const offset = 80
        const top = target.getBoundingClientRect().top + window.scrollY - offset
        window.scrollTo({ top, behavior: "smooth" })
      }
    } else {
      router.push(`/#${sectionId}`)
    }
  }

  // Close menu on resize and outside click
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false)
        setIsResourcesOpen(false)
      }
    }

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (isMobileMenuOpen && !target.closest(".mobile-menu-container")) {
        setIsMobileMenuOpen(false)
        setIsResourcesOpen(false)
      }
    }

    window.addEventListener("resize", handleResize)
    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      window.removeEventListener("resize", handleResize)
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    const scrollToHash = () => {
      const hash = typeof window !== "undefined" ? window.location.hash : ""
      if (!hash) return

      const sectionId = hash.slice(1)
      const target = document.getElementById(sectionId)
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" })
        }, 50)
      }
    }

    scrollToHash()
    window.addEventListener("hashchange", scrollToHash)
    return () => window.removeEventListener("hashchange", scrollToHash)
  }, [])

  return (
    <>
      <header className="w-full fixed left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-white/80 backdrop-blur-lg border-b border-white/20 transition-all duration-300">
        <div className="container mx-auto flex items-center justify-between max-w-7xl">
          {/* Logo - Mobile Optimized */}
          <Link href="/" className="flex items-center flex-shrink-0 min-w-0 z-50">
            <Image
              src={logo || "/placeholder.svg"}
              alt="Innfo Logo"
              width={140}
              height={56}
              className="object-contain h-8 sm:h-10 md:h-10 lg:h-12 w-auto max-w-[90px] sm:max-w-[110px] md:max-w-[130px] lg:max-w-[140px]"
              priority
              draggable={false}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="text-gray-700 hover:text-[#5c0c99] transition-colors duration-200 font-semibold text-sm xl:text-base py-2 whitespace-nowrap"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Download Button */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <Button
              onClick={() => router.push("/download")}
              className="bg-[#5c0c99] hover:bg-[#5c0c99]/90 text-white cursor-pointer px-6 xl:px-8 py-2.5 rounded-lg text-sm xl:text-base font-medium transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Download className="w-4 h-4 xl:w-5 xl:h-5" />
              Download
            </Button>
          </div>

          {/* Mobile Menu - Enhanced Touch Targets */}
          <div className="lg:hidden mobile-menu-container relative">
            <button
              onClick={() => {
                setIsMobileMenuOpen(!isMobileMenuOpen)
                setIsResourcesOpen(false)
              }}
              className="p-3 text-gray-700 hover:text-[#5c0c99] transition-colors duration-200 z-50 relative min-w-[48px] min-h-[48px] flex items-center justify-center rounded-lg hover:bg-gray-50"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <AnimatePresence>
              {isMobileMenuOpen && (
                <>
                  {/* Enhanced Mobile Backdrop */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/30 backdrop-blur-sm z-30"
                    style={{ top: "0px" }}
                  />

                  {/* Perfect Mobile Menu Drawer */}
                  <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full right-0 mt-3 w-80 sm:w-96 bg-white border border-gray-100 rounded-2xl shadow-2xl z-40 max-h-[calc(100vh-100px)] overflow-y-auto"
                  >
                    <div className="py-4">
                      {navigationItems.map((item, index) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="block px-6 py-4 text-gray-700 hover:text-[#5c0c99] hover:bg-gray-50 transition-all duration-200 font-medium text-lg min-h-[56px] flex items-center border-b border-gray-50 last:border-b-0"
                          onClick={(e) => {
                            handleSmoothScroll(e, item.href)
                            setIsMobileMenuOpen(false)
                            setIsResourcesOpen(false)
                          }}
                        >
                          {item.name}
                        </Link>
                      ))}

                      {/* Mobile Download Button - Enhanced */}
                      <div className="px-6 pt-6 pb-4">
                        <Button
                          onClick={() => {
                            router.push("/download")
                            setIsMobileMenuOpen(false)
                          }}
                          className="w-full bg-[#5c0c99] hover:bg-[#5c0c99]/90 text-white flex items-center justify-center gap-3 px-6 py-4 rounded-xl text-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl min-h-[56px] active:scale-[0.98]"
                        >
                          <Download className="w-5 h-5" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>
    </>
  )
}
