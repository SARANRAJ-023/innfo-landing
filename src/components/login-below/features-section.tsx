"use client";

import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import SmartSuggest from "@/assets/watch-room.png";
import WatchRoom from "@/assets/watch-room.png";
import WatchList from "@/assets/smart-watch-list.png";
import MovieBuddies from "@/assets/movie-buddies.png";

export default function FeaturesSection() {
  const features = [
    {
      title: "Smooth Guest Experience",
      subtitle: "Hassle-Free Onboarding",
      description:
        "Guests register via QR-based PWA, view bills, food plans, rules and property details anytime.",
      points: ["QR Onboarding", "Instant Approval", "Guest Portal"],
      imageSrc: SmartSuggest,
      imageAlt: "Guest Onboarding",
      gradient: "from-[#5c0c99] to-[#5c0c99]",
      textcolor: "text-[#5c0c99]",
    },
    {
      title: "Simplified Rent & Payments",
      subtitle: "Transparent Billing",
      description:
        "Auto-calculate rent with EB, food plans and extras — keep payments accurate and confusion-free.",
      points: ["Auto Rent", "Itemized Bills", "Easy Records"],
      imageSrc: WatchList,
      imageAlt: "Rent and Payments",
      gradient: "from-[#5c0c99] to-[#5c0c99]",
      textcolor: "text-[#5c0c99]",
    },
    {
      title: "Stay on Top of Issues",
      subtitle: "Fast Service Resolution",
      description:
        "Guests raise service requests via PWA, admins assign instantly and track until closure.",
      points: ["Quick Raise", "Live Updates", "Fast Closure"],
      imageSrc: WatchRoom,
      imageAlt: "Service Requests",
      gradient: "from-[#5c0c99] to-[#5c0c99]",
      textcolor: "text-[#5c0c99]",
    },
    {
      title: "Smarter Property Management",
      subtitle: "Manage with Ease",
      description:
        "Manage multiple properties, rooms and beds with full booking history, occupancy and availability view.",
      points: ["Multi-Building", "Room Control", "Bed Tracking"],
      imageSrc: MovieBuddies,
      imageAlt: "Property Management",
      gradient: "from-[#5c0c99] to-[#5c0c99]",
      textcolor: "text-[#5c0c99]",
    },
    {
      title: "Insights That Matter",
      subtitle: "Data-Driven Decisions",
      description:
        "Get clear dashboards for occupancy, revenue, expenses and service requests to run operations smarter.",
      points: ["Occupancy View", "Expense Trends", "Export Reports"],
      imageSrc: SmartSuggest,
      imageAlt: "Smart Dashboards",
      gradient: "from-[#5c0c99] to-[#5c0c99]",
      textcolor: "text-[#5c0c99]",
    },
  ];


  return (
    <div className="min-h-screen" id="features">
      {/* Header */}
      <div className="text-center py-16">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#5c0c99] to-[#5c0c99]/90 bg-clip-text text-transparent mb-2">
          What’s Inside Innfo?
        </h1>
        <p className="text-gray-700 text-lg">Features that Simplify PG Management</p>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 space-y-20">
        {features.map((feature, index) => {
          const isImageLeft = index % 2 === 0;

          return (
            <div key={index} className="grid md:grid-cols-2 gap-12 items-center">
              {/* Image Side */}
              <motion.div
                initial={{
                  x: isImageLeft ? -100 : 100,
                  opacity: 0,
                }}
                whileInView={{
                  x: 0,
                  opacity: 1,
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: false, amount: 0.3 }}
                className={`${!isImageLeft ? "md:order-2" : ""}`}
              >
                <div className="w-full h-full bounce-slow mx-auto flex items-center justify-center overflow-hidden">
                  <Image src={feature.imageSrc} alt={feature.imageAlt} className="rounded-lg" />
                </div>
              </motion.div>

              {/* Text Side */}
              <motion.div
                initial={{
                  x: isImageLeft ? 100 : -100,
                  opacity: 0,
                }}
                whileInView={{
                  x: 0,
                  opacity: 1,
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: false, amount: 0.3 }}
                className={`${!isImageLeft ? "md:order-1" : ""}`}
              >
                <p className="text-gray-700 text-lg font-medium mb-2">{feature.subtitle}</p>
                <h2
                  className={`text-5xl font-bold bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent mb-4`}
                >
                  {feature.title}
                </h2>
                <p className="text-gray-800 text-xl leading-relaxed mb-4">
                  {feature.description}
                </p>

                <ul className="space-y-2 text-lg text-gray-600">
                  {feature.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className={`w-4 h-4 ${feature.textcolor} mt-[2px]`} />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
