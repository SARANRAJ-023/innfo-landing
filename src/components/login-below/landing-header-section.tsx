"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import image1 from "@/assets/b1.jpg"
import image2 from "@/assets/b2.jpg"
import image3 from "@/assets/b3.jpg"
import image4 from "@/assets/b4.jpg"
import Header from "./header"
import { ArrowRight } from "lucide-react"

const heroImages = [
  { id: 1, url: image1, alt: "Purple gradient design with tropical plants" },
  { id: 2, url: image2, alt: "Marketing tactics presentation design" },
  { id: 3, url: image3, alt: "Blue gradient interface with hot air balloon" },
  { id: 4, url: image4, alt: "Blue gradient interface with hot air balloon" },
]

export default function HomePage() {
  const [isMobile, setIsMobile] = useState(false)
  const imageHeight = isMobile ? 200 : 300
  const gap = isMobile ? 15 : 20
  const totalSlideHeight = imageHeight + gap

  const extendedImages = [heroImages[heroImages.length - 1], ...heroImages, heroImages[0]]

  const [index, setIndex] = useState(1)
  const [isTransitioning, setIsTransitioning] = useState(true)
  const [textVisible, setTextVisible] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [isTabVisible, setIsTabVisible] = useState(true)

  const sliderRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    const handleVisibilityChange = () => setIsTabVisible(!document.hidden)
    document.addEventListener("visibilitychange", handleVisibilityChange)
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => setIsVisible(entry.isIntersecting)),
      { threshold: 0.1, rootMargin: "50px" }
    )
    if (sliderRef.current) observer.observe(sliderRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setTextVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  const clearSliderInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  useEffect(() => {
    clearSliderInterval()
    if (!isVisible || !isTabVisible) return
    intervalRef.current = setInterval(() => {
      setIndex((prev) => prev + 1)
      setIsTransitioning(true)
    }, 3000)
    return clearSliderInterval
  }, [isVisible, isTabVisible, clearSliderInterval])

  const handleTransitionEnd = () => {
    if (index === extendedImages.length - 1) {
      setIsTransitioning(false)
      setIndex(1)
    }
    if (index === 0) {
      setIsTransitioning(false)
      setIndex(extendedImages.length - 2)
    }
  }

  useEffect(() => {
    if (!isTransitioning) {
      const timer = requestAnimationFrame(() => setIsTransitioning(true))
      return () => cancelAnimationFrame(timer)
    }
  }, [isTransitioning])

return (
  <div className="min-h-screen ">
    {/* Header */}
    <Header />

    {/* Hero Section */}
    <main className="flex  pt-20 sm:pt-24 lg:pt-4 ">
      {/* Video Section */}
      <div className="relative w-full h-screen rounded-2xl overflow-hidden shadow-lg">
        <video
          className="w-full h-full object-cover" 
          src="https://innfo.app/uploads/banner-video.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
      </div>
    </main>
  </div>
);

}
