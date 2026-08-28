"use client";

import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import playstore from "@/assets/playstore.png";
import appleicon from "@/assets/apple-icon.png";
import bgImage from "@/assets/bg-cta.jpg"

export default function Footer() {
  const router = useRouter();

  return (
    <>
      {/* Top CTA Section */}
      <div
        className="relative overflow-hidden bg-contain bg-center  pt-24 pb-20 md:pt-[100px] md:pb-20 bg-gray-100"
      >
        {/* Background Image with Reduced Opacity */}
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url(${bgImage.src})`,
            // opacity: 0.2, 
            zIndex: 0,
          }}
        ></div>

        {/* SVG Shape */}
        {/* <div className="absolute inset-0">
          <svg
            viewBox="0 0 733 448"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M31.5 466.5L259 55.5L456 222L772.5 34"
              stroke="white"
              strokeWidth="71"
              className="opacity-20"
            />
          </svg>
        </div> */}

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex justify-center">
            <div className="w-full max-w-4xl">
              <div className="text-center relative mb-8">
                {/* Subtitle */}
                <span className="inline-block  text-black font-medium text-2xl mb-2.5 opacity-90">
                  Manage your PG hassle-free on the go!
                </span>

                {/* Animated Title */}
                <h2 className="text-black uppercase font-semibold mb-10 text-6xl md:text-8xl lg:text-9xl">
                  {"Download".split("").map((char, index) => (
                    <span
                      key={index}
                      className="relative inline-block animate-fadeUp"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </h2>


                {/* Download Buttons */}
                <div className="flex justify-center gap-4">
                  {/* Google Play */}
                  <a
                    href="https://play.google.com/store/apps/details?id=com.innfo.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-black border border-black/20 h-14 px-6 rounded-lg flex items-center gap-3 transition-transform transform hover:scale-105 hover:shadow-lg hover:bg-[#2b2b2b]"
                    aria-label="Download from Google Play"
                  >
                    <div className="w-8 h-8 relative">
                      <Image src={playstore} alt="Play Store" fill className="object-contain" />
                    </div>
                    <div className="text-left leading-tight">
                      <div className="text-xs text-white/80">GET IT ON</div>
                      <div className="text-sm font-semibold text-white">Google Play</div>
                    </div>
                  </a>

                  {/* App Store */}
                  <a
                    href="https://apps.apple.com/app/idXXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-black border border-black/20 h-14 px-6 rounded-lg flex items-center gap-3 transition-transform transform hover:scale-105 hover:shadow-lg hover:bg-[#2b2b2b]"
                    aria-label="Download from App Store"
                  >
                    <div className="w-8 h-8 relative">
                      <Image src={appleicon} alt="App Store" fill className="object-contain" />
                    </div>
                    <div className="text-left leading-tight">
                      <div className="text-xs text-white/80">Download on the</div>
                      <div className="text-sm font-semibold text-white">App Store</div>
                    </div>
                  </a>
                </div>


              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Section */}
      <footer className="relative w-full bg-[#5c0c99] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between gap-12">
          {/* Left Section */}
          <div className="flex flex-col items-center md:items-start gap-6 w-full">
            {/* Social Media */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Link href="https://www.facebook.com/innfo" aria-label="Facebook">
                <Facebook className="w-6 h-6 hover:text-[#d9b3ff] transition" />
              </Link>
              <Link href="https://x.com/innfo" aria-label="Twitter">
                <Twitter className="w-6 h-6 hover:text-[#d9b3ff] transition" />
              </Link>
              <Link href="https://www.youtube.com/@innfo" aria-label="YouTube">
                <Youtube className="w-6 h-6 hover:text-[#d9b3ff] transition" />
              </Link>
              <Link href="https://www.instagram.com/innfo" aria-label="Instagram">
                <Instagram className="w-6 h-6 hover:text-[#d9b3ff] transition" />
              </Link>
              <Link href="https://www.linkedin.com/company/innfo" aria-label="LinkedIn">
                <Linkedin className="w-6 h-6 hover:text-[#d9b3ff] transition" />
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

          {/* Right Section */}
          <div className="text-center md:text-right w-full">
            <h3 className="text-xl font-bold mb-2">Contact</h3>
            <a
              href="mailto:support@innfo.app"
              className="text-sm hover:text-[#d9b3ff] block mb-6"
            >
              support@innfo.app
            </a>

            {/* <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-end"> */}
            {/* Google Play */}
            {/* <button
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
              </button> */}

            {/* App Store */}
            {/* <button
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
            </div> */}
          </div>
        </div>
      </footer>
    </>
  );
}
