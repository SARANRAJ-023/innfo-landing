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
      title: "Smart PG Dashboard",
      subtitle: "Centralized Control",
      description:
        "Innfo’s intuitive dashboard offers a centralized view of your PG operations, from occupancy and payments to complaints and updates.",
      points: ["Live Occupancy Overview", "Quick Actions", "Insightful Analytics"],
      imageSrc: SmartSuggest,
      imageAlt: "PG Dashboard",
      gradient: "from-[#5c0c99] to-[#5c0c99]",
      textcolor: "text-[#5c0c99]",
    },
    {
      title: "Automated Rent Collection",
      subtitle: "Seamless Payments",
      description:
        "Say goodbye to manual rent tracking. Innfo automates rent reminders, collects payments, and keeps logs for each tenant.",
      points: ["Auto Reminders", "Online Payment Gateway", "Monthly Reports"],
      imageSrc: WatchList,
      imageAlt: "Rent Collection",
      gradient: "from-[#5c0c99] to-[#5c0c99]",
      textcolor: "text-[#5c0c99]",
    },
    {
      title: "Tenant Management System",
      subtitle: "Profile & Stay Info",
      description:
        "Efficiently handle tenant onboarding, document verification, and keep track of room allocations and tenure details.",
      points: ["Digital Onboarding", "Room Allotment", "ID Verification & Records"],
      imageSrc: WatchRoom,
      imageAlt: "Tenant Management",
      gradient: "from-[#5c0c99] to-[#5c0c99]",
      textcolor: "text-[#5c0c99]",
    },
    {
      title: "Maintenance & Complaints",
      subtitle: "Stay on Top of Issues",
      description:
        "Tenants can raise complaints and maintenance requests directly through the app, ensuring nothing gets missed.",
      points: ["Real-Time Notifications", "Track Status", "Assign Staff Instantly"],
      imageSrc: MovieBuddies,
      imageAlt: "Maintenance System",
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
