"use client";

import { ArrowRight, CuboidIcon, Box } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Image from "next/image";
import oldWay from "@/assets/old-way.webp";
import newWay from "@/assets/New-way.jpg";
import { useRef } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function OldWayNewWay() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
    }),
  };

  const itemFadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.4, ease: "easeOut" },
    }),
  };

  return (
    <section className="py-12 md:py-16 bg-white" id="why-innfo">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className=" text-center mb-10 px-4"
      >
        <div className="inline-block bg-[#5c0c99]/10 text-[#5c0c99] px-4 py-1 rounded-full text-sm font-medium mb-6">
          Why Innfo
        </div>
        <h2 className="text-3xl md:text-5xl font-bold leading-tight text-gray-800">
          From Manual Chaos to
          <br className="hidden sm:block" />
          <span className="text-[#5c0c99] mt-2"> Smart, Transparent Operations</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mt-3 text-base md:text-lg">
          Replace spreadsheets, paper agreements, and fragmented tools with a unified platform for room management, onboarding, rent, visitors, and announcements.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          custom={0}
          variants={fadeInUp}
          className="p-6 flex flex-col"
        >
          <div className="flex items-center gap-2 mb-4">
            <CuboidIcon className="text-gray-700" size={24} />
            <h3 className="text-lg md:text-xl font-bold text-gray-800">Before Innfo</h3>
          </div>
          <div className="relative flex-1">
            <Image
              src={oldWay || "/placeholder.svg"}
              alt="Old Workflow"
              width={600}
              height={450}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="rounded-xl shadow-md w-full h-auto object-cover"
              priority
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-6">
            {[
              { label: "Booking", value: "Manual Entry" },
              { label: "Agreements", value: "Paper & Delays" },
              { label: "Records", value: "Scattered Files" },
              { label: "Visibility", value: "Low & Risky" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemFadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index}
                className="text-center md:text-left"
              >
                <p className="text-sm text-gray-500 leading-tight">{item.label}</p>
                <p className="font-bold text-lg leading-tight text-[#5c0c99]">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          custom={1}
          variants={fadeInUp}
          className="p-6 flex flex-col"
        >
          <div className="flex items-center gap-2 mb-4">
            <Box className="text-[#5c0c99]" size={24} />
            <h3 className="text-lg md:text-xl font-bold text-[#5c0c99]">With Innfo</h3>
          </div>
          <div className="relative flex-1">
            <Image
              src={newWay || "/placeholder.svg"}
              alt="New Workflow"
              width={600}
              height={450}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="rounded-xl shadow-md w-full h-auto object-cover"
              priority
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-6">
            {[
              { label: "Booking", value: "Online & Instant" },
              { label: "Agreements", value: "Digital e‑Sign" },
              { label: "Records", value: "Centralized Logs" },
              { label: "Visibility", value: "Live & Clear" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemFadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index}
                className="bg-purple-50 p-2 rounded-2xl shadow-sm text-center md:text-left"
              >
                <p className="text-sm text-gray-500 leading-tight">{item.label}</p>
                <p className="font-bold text-md text-[#52018E] leading-tight">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="flex flex-col items-center mt-8 px-4"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
          <div className="flex flex-col items-center space-y-2 sm:space-y-3 mt-4">
            <Button
              onClick={() => {
                router.push("/download");
              }}
              className="flex items-center gap-2 px-8 py-6 text-white text-lg font-semibold rounded-lg cursor-pointer transition-colors bg-[#52018E] hover:bg-[#41106a]"
            >
              Manage Your PG with Innfo <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-gray-500 text-xs md:text-sm">Book a free demo — No commitment required</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
