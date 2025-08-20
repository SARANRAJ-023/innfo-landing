"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import workflow1 from "@/assets/step1.png"; // Replace with Innfo step image
import workflow2 from "@/assets/step2.png"; // Replace with Innfo step image
import workflow3 from "@/assets/step3.png"; // Replace with Innfo step image

const WorkflowSection = () => {
  const steps = [
    {
      stepNumber: "01",
      title: "Download Innfo App",
      description:
        "Get started by installing the Innfo app on Android, iOS, or access it via web. Whether on mobile or desktop, managing your PG has never been this convenient and accessible.",
      image: workflow1,
      alt: "Download Innfo app"
    },
    {
      stepNumber: "02",
      title: "Add Your PG Details",
      description:
        "Quickly register your PG, rooms, and tenant details. Innfo allows you to input occupancy, rent structure, and amenities for a fully organized digital PG setup.",
      image: workflow2,
      alt: "Add PG details"
    },
    {
      stepNumber: "03",
      title: "Automate & Monitor Everything",
      description:
        "Track rent payments, complaints, maintenance, and more – all in one place. Innfo automates routine tasks and helps you stay on top of your PG’s performance.",
      image: workflow3,
      alt: "Automate PG operations"
    }
  ];

  return (
    <section className="relative py-20 mt-6 mb-6">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center py-4">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-2"
          >
            How <span className='text-[#5c0c99]'>Innfo</span> Works –{" "}
            <span className='bg-gradient-to-r from-[#5c0c99] to-[#5c0c99] bg-clip-text text-transparent'>
              Fast, Simple & Organized
            </span>
          </motion.h2>
          <motion.p
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-gray-700 max-w-2xl mx-auto"
          >
            From setup to automation, Innfo helps PG owners manage their property effortlessly and efficiently.
          </motion.p>
        </div>

        {/* Steps Container */}
        <div className="relative mt-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="sticky top-30 gap-10 flex items-center justify-center"
              style={{ zIndex: index + 1 }}
            >
              <div
                className={`relative rounded-2xl overflow-visible mt-10 bg-gray-100 border border-gray-200/50 p-8 md:p-12 w-full max-w-5xl mx-auto ${index === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex flex-col md:flex-row items-center gap-8">
                  {/* Text Content */}
                  <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                    className={`flex-1 text-white ${index === 1 ? 'md:pl-8' : 'md:pr-8'}`}
                  >
                    <h3 className="text-xl font-medium text-gray-800 opacity-80 mb-8">
                      Step: {step.stepNumber}
                    </h3>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#5c0c99] to-[#5c0c99] bg-clip-text text-transparent">
                      {step.title}
                    </h2>
                    <p className="text-lg opacity-90 text-gray-800 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>

                  {/* Image */}
                  <div className="flex-shrink-0 relative z-50 hidden md:block">
                    <div className="relative w-64 h-80 md:w-72 md:h-96 overflow-visible">
                      <div className="absolute -top-[30%] -bottom-[40%] left-0 right-0">
                        <Image
                          src={step.image}
                          alt={step.alt}
                          fill
                          className="object-contain"
                          sizes="(max-width: 768px) 256px, 288px"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
