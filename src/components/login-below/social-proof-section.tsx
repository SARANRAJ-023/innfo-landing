'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import pic from "@/assets/phone-mockup.png"
import Link from 'next/link'
import { ArrowRight, CalendarCheck, CreditCard, Home, MapPin, ToolCase, User } from 'lucide-react'
import { motion } from 'framer-motion'

export default function SocialProofSection() {
  const countRef = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  const [pgCount, setPgCount] = useState(0)
  const [ownerCount, setOwnerCount] = useState(0)
  const [bookingCount, setBookingCount] = useState(0)
  const [cityCount, setCityCount] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          animateCount(setPgCount, 1500, 2000)
          animateCount(setOwnerCount, 800, 2000)
          animateCount(setBookingCount, 12000, 2000)
          animateCount(setCityCount, 25, 2000)
        }
      },
      { threshold: 0.5 }
    )

    if (countRef.current) {
      observer.observe(countRef.current)
    }

    return () => {
      if (countRef.current) {
        observer.unobserve(countRef.current)
      }
    }
  }, [hasAnimated])

  const animateCount = (setFn: (val: number) => void, end: number, duration: number) => {
    const start = performance.now()

    const step = (timestamp: number) => {
      const progress = Math.min((timestamp - start) / duration, 1)
      setFn(Math.floor(progress * end))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }

  return (
    <div className="relative overflow-hidden py-20 px-6 lg:px-24">
      <div className="mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Left - Image */}
        <div className="w-full lg:w-1/2 flex justify-center bounce-slow">
          <Image src={pic} alt="Innfo App Preview" className="rounded-lg" />
        </div>

        {/* Right - Text Content */}
        <div className="w-full lg:w-1/2 space-y-8" ref={countRef}>
          <div>
            <motion.h1
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: false, amount: 0.5 }}
              className="text-4xl lg:text-5xl font-bold text-[#5c0c99] leading-tight mb-4"
            >
              Innfo: Manage Your PG Properties Effortlessly
            </motion.h1>

            <motion.p
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: false, amount: 0.5 }}
              className="text-lg text-gray-800 leading-relaxed">
              Innfo is a smart platform designed exclusively for PG owners to manage bookings, track residents, handle payments, and simplify communication—all in one place. Save time, reduce paperwork, and grow your business.
            </motion.p>
          </div>


          {/* Stats / Features Cards */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {[
              { title: "Smart PG Dashboard", subtitle: "Centralized Control", icon: Home, bgColor: "bg-purple-100 text-purple-600" },
              { title: "Automated Rent Collection", subtitle: "Seamless Payments", icon: CreditCard, bgColor: "bg-blue-100 text-blue-600" },
              { title: "Tenant Management System", subtitle: "Profile & Stay Info", icon: User, bgColor: "bg-green-100 text-green-600" },
              { title: "Maintenance & Complaints", subtitle: "Stay on Top of Issues", icon: ToolCase, bgColor: "bg-yellow-100 text-yellow-600" },
            ].map((feature, index) => (
              <div key={index} className="flex items-center bg-gray-50 p-4 rounded-xl shadow hover:shadow-xl transition">
                <div className={`flex-shrink-0 w-12 h-12 ${feature.bgColor} rounded-full flex items-center justify-center mr-4`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-800">{feature.title}</div>
                  <div className="text-sm text-gray-500">{feature.subtitle}</div>
                </div>
              </div>
            ))}
          </motion.div>


          {/* CTA Button */}
          <div>
            <Link href={"/download"}>
              <Button
                size="lg"
                className="hidden sm:flex items-center gap-2 px-8 py-6 text-white text-lg font-semibold rounded-lg cursor-pointer  bg-[#5c0c99] hover:bg-purple-700 transition-colors"
              >
                Get Started with Innfo <ArrowRight />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
