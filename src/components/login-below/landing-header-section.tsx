"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import image1 from "@/assets/b1.jpg"
import image2 from "@/assets/b2.jpg"
import image3 from "@/assets/b3.jpg"
import image4 from "@/assets/b4.jpg"
// import image5 from "@/assets/b1.jpg"
// import image6 from "@/assets/b2.jpg"
import logo from "@/assets/qualifit-black-logo.png"

const heroImages = [
  { id: 1, url: image1, alt: "Purple gradient design with tropical plants" },
  { id: 2, url: image2, alt: "Marketing tactics presentation design" },
  { id: 3, url: image3, alt: "Blue gradient interface with hot air balloon" },
  { id: 4, url: image4, alt: "Blue gradient interface with hot air balloon" },
  // { id: 5, url: image5, alt: "Blue gradient interface with hot air balloon" },
  // { id: 6, url: image6, alt: "Blue gradient interface with hot air balloon" },
]

export default function HomePage() {
  const imageHeight = 300
  const gap = 20
  const totalSlideHeight = imageHeight + gap

  const extendedImages = [
    heroImages[heroImages.length - 1],
    ...heroImages,
    heroImages[0],
  ]

  const [index, setIndex] = useState(1)
  const [isTransitioning, setIsTransitioning] = useState(true)
  const [textVisible, setTextVisible] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [isTabVisible, setIsTabVisible] = useState(true)

  const sliderRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Handle page visibility changes (tab switching)
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden)
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  // Detect when the section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting)
        })
      },
      { threshold: 0.1, rootMargin: '50px' }
    )

    if (sliderRef.current) {
      observer.observe(sliderRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Trigger text animation on mount
  useEffect(() => {
    const timer = setTimeout(() => setTextVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  // Clear interval function
  const clearSliderInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  // Slider autoplay - works when visible and tab is active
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
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 lg:px-12">
        <div className="flex items-center space-x-8">
          <div className="w-32 h-auto">
            <Image src={logo} alt="Innfo Logo" className="object-contain" priority />
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <Button className="flex items-center space-x-2 px-8 py-3 border border-gray-700 text-gray-700 hover:bg-gray-100 rounded-lg text-lg transition-colors">
            Login
          </Button>
          <Button className="bg-[#5c0c99] text-white px-6 py-2 rounded-lg">
            Start for free
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-row items-center justify-between px-6 lg:px-12">
        {/* Left Content */}
        <div className="flex-1 max-w-2xl mb-12 lg:mb-0 lg:pr-12">
<h1
  className={`text-5xl lg:text-6xl font-bold leading-tight mb-6 transition-all duration-1000 ease-out 
    bg-gradient-to-r from-[#5c0c99] via-[#7b42d6] to-[#9b6ffb] bg-clip-text text-transparent
    ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
>
  Smart Property Management Made Simple
</h1>

          <p
            className={`text-xl text-gray-600 leading-relaxed mb-8 max-w-lg transition-all duration-1000 ease-out delay-200 ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
             Innfo helps you manage rooms, guests, leads, payments, and expenses 
             seamlessly—streamlining operations, improving efficiency, and ensuring 
             complete financial clarity for your business.
          </p>
          <div
            className={`flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 transition-all duration-1000 ease-out delay-500 ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Button className="bg-[#5c0c99] hover:bg-[#5c0c99]/90 text-white px-8 py-3 rounded-lg text-lg">
              Try Innfo Free
            </Button>
            {/* <Button
              type="button"
              className="flex items-center space-x-2 px-8 py-3 border border-gray-700 text-gray-700 hover:bg-gray-100 rounded-lg text-lg transition-colors"
            >
              <span>For Tenants: Explore PG Info</span>
            </Button> */}
          </div>
        </div>

        {/* Right Looping Peek Slider with Feathered Fade Effect */}
        <div className="flex-1 max-w-5xl flex justify-center" ref={sliderRef}>
          <div className="relative w-full h-[600px] overflow-hidden">
            {/* Feathered fade gradients - Top and Bottom */}
            <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-white via-white/50 to-transparent z-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white via-white/50 to-transparent z-10 pointer-events-none" />
            
            {/* Slider Content */}
            <div
              className="flex flex-col items-center will-change-transform"
              style={{
                gap: `${gap}px`,
                transform: `translateY(-${index * totalSlideHeight - imageHeight / 2}px)`,
                transition: isTransitioning ? "transform 0.7s ease-in-out" : "none",
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {extendedImages.map((img, i) => (
                <div
                  key={`${img.id}-${i}`}
                  className="relative w-full overflow-hidden rounded-2xl flex-shrink-0"
                  style={{ height: `${imageHeight}px` }}
                >
                  <Image 
                    src={img.url} 
                    alt={img.alt} 
                    fill 
                    className="object-cover rounded-2xl" 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="eager"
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
