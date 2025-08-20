"use client"

import Link from "next/link"
import { BedDouble, Wifi, ShieldCheck, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export default function PGBenefitsSection() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-purple-100 text-[purple-600] font-medium text-sm tracking-wide">
          WHY CHOOSE OUR PG?
        </div>
        <h3 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight max-w-4xl mx-auto">
          Experience Smart PG Living – Convenience, Comfort & Community
        </h3>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {[
          {
            icon: <BedDouble className="text-primary mr-2" size={40} />,
            value: "Fully Furnished",
            label: "COMFORTABLE LIVING",
            title: "Modern Rooms",
            content: (
              <>
                Spacious, well-ventilated rooms with <strong>attached bathrooms, wardrobes, and comfy beds</strong>.
              </>
            ),
            caseStudySlug: "modern-rooms-benefits",
          },
          {
            icon: <Wifi className="text-primary mr-2" size={40} />,
            value: "High-Speed",
            label: "SEAMLESS CONNECTIVITY",
            title: "Wi-Fi & Workspace",
            content: (
              <>
                Stay connected with <strong>24/7 high-speed internet</strong> and peaceful common work areas for your productivity.
              </>
            ),
            caseStudySlug: "wifi-workspace-benefits",
          },
          {
            icon: <ShieldCheck className="text-primary mr-2" size={40} />,
            value: "24x7",
            label: "SAFETY & SUPPORT",
            title: "Security & Hygiene",
            content: (
              <>
                We ensure <strong>round-the-clock security</strong> and regular sanitization for a safe and healthy stay.
              </>
            ),
            caseStudySlug: "safety-cleanliness-benefits",
          },
        ].map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: false }}
            className="bg-[#f5f7ff] border rounded-xl p-10 flex flex-col shadow-sm"
          >
            <div className="mb-6 text-center">
              <div className="text-3xl font-semibold text-gray-800 uppercase tracking-wide">
                {card.title}
              </div>
            </div>
            <div className="flex items-center justify-center mb-2">
              {card.icon}
              <span className="text-primary text-3xl font-bold">{card.value}</span>
            </div>
            <div className="text-center text-sm text-gray-600 uppercase font-semibold mb-6 tracking-wider">
              {card.label}
            </div>
            <p className="text-center text-gray-700 text-base leading-relaxed mb-8">{card.content}</p>
            <div className="mt-auto text-center">
              <Link
                href={`/facilities/${card.caseStudySlug}`}
                className="inline-flex items-center text-primary font-semibold hover:underline hover:text-black"
              >
                Explore More <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
