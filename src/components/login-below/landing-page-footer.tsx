"use client"

import { motion } from "framer-motion"
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import Image from "next/image";
import { useRouter } from "next/navigation"
import playstore from "@/assets/playstore.png";
import appleicon from "@/assets/apple-icon.png";

interface Star {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  animationDelay: number
}

export default function Component() {
  const [stars, setStars] = useState<Star[]>([])
  const router = useRouter();

  useEffect(() => {
    const generateStars = () => {
      const newStars: Star[] = []
      for (let i = 0; i < 50; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.8 + 0.2,
          animationDelay: Math.random() * 4,
        })
      }
      setStars(newStars)
    }

    generateStars()
  }, [])

  return (
    <footer className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#2d0a4d] via-[#5c0c99] to-[#8b4cb8]">
      {/* Animated Stars Background */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, star.opacity, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              delay: star.animationDelay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Large Gamma Text */}
        <div className="flex flex-1 items-center justify-center">
          <motion.h1
            className="text-[12rem] font-bold text-white/20 md:text-[16rem] lg:text-[20rem]"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            Innfo
          </motion.h1>
        </div>

        {/* Footer Links */}
        <footer className=" text-white py-10 px-6  md:px-12">
            <div className=" mx-10 flex flex-col md:flex-row justify-between gap-12">
                {/* Left Section: Social + Links */}
                <div className="flex flex-col items-center md:items-start gap-6 w-full">
                    {/* Social Media Icons */}
                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                        <Link href="https://www.facebook.com/innfo" aria-label="Facebook">
                            <Facebook className="w-6 h-6 hover:text-[#5c0c99] transition" />
                        </Link>
                        <Link href="https://x.com/innfo" aria-label="Twitter">
                            <Twitter className="w-6 h-6 hover:text-[#5c0c99] transition" />
                        </Link>
                        <Link href="https://www.youtube.com/@innfo" aria-label="YouTube">
                            <Youtube className="w-6 h-6 hover:text-[#5c0c99] transition" />
                        </Link>
                        <Link href="https://www.instagram.com/innfo" aria-label="Instagram">
                            <Instagram className="w-6 h-6 hover:text-[#5c0c99] transition" />
                        </Link>
                        <Link href="https://www.linkedin.com/company/innfo" aria-label="LinkedIn">
                            <Linkedin className="w-6 h-6 hover:text-[#5c0c99] transition" />
                        </Link>
                    </div>

                    {/* Bottom Links */}
                    <div className="flex flex-wrap justify-center md:justify-start items-center text-xs gap-4 md:gap-8 text-center md:text-left">
                        <div>© {new Date().getFullYear()} Innfo. All rights reserved.</div>
                        <Link href="/privacypolicy" className="hover:underline">
                            Privacy Policy
                        </Link>
                        <Link href="/returnpolicy" className="hover:underline">
                            Return Policy
                        </Link>
                        <Link href="/termsandconditions" className="hover:underline">
                            Terms of Use
                        </Link>
                    </div>

                </div>

                {/* Right Section: Contact & Buttons */}
                <div className="text-center md:text-right w-full">
                    <h3 className="text-xl font-bold  mb-2">
                        Contact
                    </h3>
                    <a
                        href="mailto:support@innfo.app"
                        className="text-sm hover:text-primary block mb-6"
                    >
                        support@innfo.app
                    </a>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-end">
                        {/* Google Play */}
                        <button
                            onClick={() => router.push("/download")}
                            className="bg-black hover:bg-white/20 transition-colors border border-white/20 h-14 px-6 rounded-lg"
                            aria-label="Download from Google Play"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 relative">
                                    <Image src={playstore} alt="Play Store" fill className="object-contain" />
                                </div>
                                <div className="text-left leading-tight">
                                    <div className="text-xs text-white/80">GET IT ON</div>
                                    <div className="text-sm font-semibold text-white">Google Play</div>
                                </div>
                            </div>
                        </button>

                        {/* App Store */}
                        <button
                            onClick={() => router.push("/download")}
                            className="bg-black hover:bg-white/20 transition-colors border border-white/20 h-14 px-6 rounded-lg"
                            aria-label="Download from App Store"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 relative">
                                    <Image src={appleicon} alt="App Store" fill className="object-contain" />
                                </div>
                                <div className="text-left leading-tight">
                                    <div className="text-xs text-white/80">Download on the</div>
                                    <div className="text-sm font-semibold text-white">App Store</div>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </footer>
      </div>
    </footer>
  )
}
