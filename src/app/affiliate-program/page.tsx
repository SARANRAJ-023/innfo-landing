"use client"

import FAQSection from "@/components/login-below/faq-section"
import Header from "@/components/login-below/header"
import LandingPageFooter from "@/components/login-below/landing-page-footer"
import TestimonialsSection from "@/components/login-below/testimonials-section"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
// Import React Icons
import { 
  FaMoneyBillWave, 
  FaUsers, 
  FaTools, 
  FaChartLine, 
  FaBuilding, 
  FaChartBar 
} from "react-icons/fa"

const steps = [
  {
    stepNumber: "01",
    title: "Download Innfo App",
    description:
      "Get started by installing the Innfo app on Android, iOS, or access it via web. Whether on mobile or desktop, managing your PG has never been this convenient and accessible.",
  },
  {
    stepNumber: "02",
    title: "Add Your PG Details",
    description:
      "Quickly register your PG, rooms, and tenant details. Innfo allows you to input occupancy, rent structure, and amenities for a fully organized digital PG setup.",
  },
  {
    stepNumber: "03",
    title: "Automate & Monitor Everything",
    description:
      "Track rent payments, complaints, maintenance, and more – all in one place. Innfo automates routine tasks and helps you stay on top of your PG's performance.",
  },
]

const benefits = [
  {
    icon: FaMoneyBillWave,
    title: "Automated Rent Collection",
    description: "Collect and track rent payments digitally. Tenants can pay online, and you get instant updates on due or pending payments.",
    color: "#10B981" // Green
  },
  {
    icon: FaUsers,
    title: "Centralized Tenant Management",
    description: "Manage all tenant details, ID proofs, agreements, and history in one place. No more paperwork headaches.",
    color: "#3B82F6" // Blue
  },
  {
    icon: FaTools,
    title: "Complaint & Maintenance Tracking",
    description: "Tenants can raise issues, and you can assign and track maintenance tasks. Improve service quality and tenant satisfaction.",
    color: "#F59E0B" // Orange
  },
  {
    icon: FaChartLine,
    title: "Expense & Utility Monitoring",
    description: "Record all PG expenses and utilities like electricity and water. Keep your finances transparent and organized.",
    color: "#EF4444" // Red
  },
  {
    icon: FaBuilding,
    title: "Multi-Property Management",
    description: "Own multiple PGs or hostels? Manage them all seamlessly in a single dashboard.",
    color: "#8B5CF6" // Purple
  },
  {
    icon: FaChartBar,
    title: "Real-Time Analytics",
    description: "Get insights into occupancy, rent collection, complaints, and expenses. Make smarter decisions with data-driven insights.",
    color: "#06B6D4" // Cyan
  }
]

export default function AffiliatePage() {
  const router = useRouter()

  return (
    <div className="min-h-screen text-white">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4 text-center ">
        <div className="max-w-5xl pt-8 mx-auto">
          <h1 className="text-5xl font-extrabold mb-6 text-black leading-tight">
            Simplify PG & Hostel Management with <span className="text-[#5c0c99]">Innfo</span>
          </h1>
          <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
            Managing PGs and Hostels is no longer a hassle. Innfo provides a complete solution to register your PG, manage tenants, automate rent collection, handle complaints, and monitor expenses all from your phone or desktop.
          </p>
          
          <Button
            onClick={() => router.push("/download")}
            className="bg-[#5c0c99] hover:bg-[#4a087d] text-white px-10 py-4 text-lg rounded-xl shadow-lg transition-all"
          >
            Get Started Now
          </Button>
        </div>
      </section>

      {/* Steps Section */}
      <section className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl mb-10 text-black font-bold text-center">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl transition-all h-full">
                  <CardContent className="p-8 text-center">
                    <span className="bg-[#5c0c99] text-white text-xs font-bold px-4 py-1 rounded-full inline-block mb-4">
                      STEP {item.stepNumber}
                    </span>
                    <h3 className="text-xl font-semibold text-[#5c0c99] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Program Benefits */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-purple-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-black">
            Why Choose Innfo for Your PG Management?
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, idx) => {
              const IconComponent = benefit.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        {/* Icon Container */}
                        <div 
                          className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${benefit.color}20` }}
                        >
                          <IconComponent 
                            className="text-2xl"
                            style={{ color: benefit.color }}
                          />
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-3 text-black">
                            {benefit.title}
                          </h3>
                          <p className="text-gray-600 leading-relaxed">
                            {benefit.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <FAQSection />
      <LandingPageFooter />
    </div>
  )
}
