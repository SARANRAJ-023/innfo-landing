"use client";

import Image from "next/image";
import loginlogo from "@/assets/innfo-logo.png";
import phoneMockup from "@/assets/phone-mockup.png";
import playstore from "@/assets/playstore.png";
import appleicon from "@/assets/apple-icon.png";

declare const gtag: (...args: any[]) => void | undefined;

export default function Download() {
  const handleGooglePlayDownload = () => {
    const playStoreUrl =
      "https://play.google.com/store/apps/details?id=com.techades.suggesto";
    window.open(playStoreUrl, "_blank", "noopener,noreferrer");
    if (typeof gtag !== "undefined") {
      gtag("event", "click", {
        event_category: "App Download",
        event_label: "Google Play Store",
        value: 1,
      });
    }
  };

  const handleAppStoreDownload = () => {
    const appStoreUrl = "https://apps.apple.com/app/suggesto/id1234567890";
    window.open(appStoreUrl, "_blank", "noopener,noreferrer");
    if (typeof gtag !== "undefined") {
      gtag("event", "click", {
        event_category: "App Download",
        event_label: "Apple App Store",
        value: 1,
      });
    }
  };

  return (
    <div className="w-screen min-h-screen bg-white lg:h-screen lg:overflow-hidden lg:fixed lg:top-0 lg:left-0">
      <div className="container mx-auto h-full px-6 flex items-center">
        <div className="grid lg:grid-cols-2 items-center gap-10 w-full py-12 lg:py-0">
          {/* Left content */}
          <div className="space-y-8">
            <Image
              src={loginlogo}
              alt="Innfo Logo"
              width={160}
              height={44}
              className="object-contain"
              priority
              draggable={false}
            />

            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
                Manage Your PG Smarter with Innfo
              </h1>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-md">
                Simplify guest management, handle payments, track expenses, and
                run your PG efficiently all from one app.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              {/* Play Store Button */}
              <button
                onClick={handleGooglePlayDownload}
                className="bg-[#5c0c99] hover:bg-[#5c0c99]/80 transition-colors h-14 px-6 rounded-lg focus:outline-none  flex items-center gap-3 text-white"
                aria-label="Download Innfo from Google Play Store"
              >
                <div className="w-8 h-8 relative " >
                  <Image
                    src={playstore}
                    alt="Play Store"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-xs text-white/90">GET IT ON</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </button>

              {/* App Store Button */}
              <button
                onClick={handleAppStoreDownload}
                className="bg-[#5c0c99] hover:bg-[#5c0c99]/80 transition-colors h-14 px-6 rounded-lg focus:outline-none  flex items-center gap-3 text-white"
                aria-label="Download Innfo from Apple App Store"
              >
                <div className="w-8 h-8 relative">
                  <Image
                    src={appleicon}
                    alt="App Store"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-xs text-white/90">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </button>
            </div>
          </div>

          {/* Right content - Phone mockup */}
          <div className="relative flex justify-center lg:justify-end h-[420px] md:h-[520px] bounce-slow">
            <Image
              src={phoneMockup}
              alt="Phone Mockup"
              fill
              className="object-contain"
              priority
            />

            {/* Splash effects with brand colors */}
            <div className="absolute top-6 left-8 w-16 h-16 bg-[#3D7FDB]/30 blur-2xl rounded-full animate-float" />
            <div className="absolute top-20 right-10 w-12 h-12 bg-[#3D7FDB]/20 blur-xl rounded-full animate-pulse" />
            <div className="absolute bottom-8 left-14 w-20 h-20 bg-[#3D7FDB]/25 blur-3xl rounded-full animate-float-slow" />
          </div>
        </div>
      </div>
    </div>
  );
}
