"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import image1 from "@/assets/b1.jpg"
import image2 from "@/assets/b2.jpg"
import image3 from "@/assets/b3.jpg"
import image4 from "@/assets/b4.jpg"
import Header from "./header"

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
    <div className="min-h-screen bg-white scroll-smooth">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <main className="flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 lg:px-12 pt-20 sm:pt-24 lg:pt-4 gap-8 sm:gap-12 lg:gap-6 min-h-[calc(100vh-80px)] lg:min-h-screen">
        
        {/* Content Section */}
        <div className="order-2 lg:order-1 flex-1 w-full max-w-2xl text-left lg:pr-8 xl:pr-12">
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 transition-all duration-1000 ease-out 
              bg-gradient-to-r from-[#5c0c99] via-[#7b42d6] to-[#9b6ffb] bg-clip-text text-transparent
              ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            Smart Property Management Made Simple
          </h1>
          <p
            className={`text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed mb-6 sm:mb-8 max-w-lg transition-all duration-1000 ease-out delay-200
              ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            Innfo helps you manage rooms, guests, leads, payments, and expenses seamlessly streamlining operations,
            improving efficiency, and ensuring complete financial clarity for your business.
          </p>
          <div
            className={`flex flex-col sm:flex-row items-start sm:items-center justify-start space-y-4 sm:space-y-0 sm:space-x-6 transition-all duration-1000 ease-out delay-500 
              ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Button className="bg-[#5c0c99] hover:bg-[#5c0c99]/90 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-base sm:text-lg font-medium">
              Try Innfo Free
            </Button>
          </div>
        </div>

        {/* Hero Images Slider */}
        <div className="order-1 lg:order-2 flex-1 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl flex justify-center" ref={sliderRef}>
          <div className="relative w-full h-[280px] sm:h-[320px] md:h-[400px] lg:h-[500px] xl:h-[600px] overflow-hidden rounded-2xl">
            {/* Gradients */}
            <div className="absolute top-0 left-0 right-0 h-12 sm:h-16 lg:h-20 bg-gradient-to-b from-white via-white/70 to-transparent z-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-12 sm:h-16 lg:h-20 bg-gradient-to-t from-white via-white/70 to-transparent z-10 pointer-events-none" />

            {/* Slider Items */}
            <div
              className="flex flex-col items-center will-change-transform h-full"
              style={{
                gap: `${gap}px`,
                transform: `translateY(-${index * totalSlideHeight - (isMobile ? 100 : imageHeight / 2)}px)`,
                transition: isTransitioning ? "transform 0.7s ease-in-out" : "none",
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {extendedImages.map((img, i) => (
                <div
                  key={`${img.id}-${i}`}
                  className="relative w-full flex-shrink-0 rounded-xl sm:rounded-2xl overflow-hidden flex items-center justify-center bg-white"
                  style={{ height: `${imageHeight}px` }}
                >
                  <Image
                    src={img.url || "/placeholder.svg"}
                    alt={img.alt}
                    fill
                    className="object-contain lg:object-cover transition-all duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 90vw, (max-width: 1024px) 50vw, 40vw"
                    loading="eager"
                    priority={i <= 2}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
