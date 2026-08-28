"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, ArrowLeft, Star } from 'lucide-react';
import useEmblaCarousel from "embla-carousel-react";
import women1 from "@/assets/women1.webp";
import women2 from "@/assets/women2.webp";
import Bhai from "@/assets/bhai.webp";
import sanjay from "@/assets/sanjay.webp";
import varma from "@/assets/varma.webp";
import santhosh from "@/assets/santhosh.webp";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function TestimonialsSection() {
  const router = useRouter();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: "trimSnaps",
  });

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);

    let timeoutId: ReturnType<typeof setTimeout>;
    const autoScroll = () => {
      if (emblaApi && !isPaused) {
        emblaApi.scrollNext();
      }
      timeoutId = setTimeout(autoScroll, 4000);
    };
    timeoutId = setTimeout(autoScroll, 4000);
    return () => clearTimeout(timeoutId);
  }, [emblaApi, onSelect, isPaused]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const testimonials = [
    {
      name: "Sunshine PG",
      role: "Ramesh Gupta – Delhi",
      title: "Simplified Management",
      content:
        "Innfo made running my PG easier than ever. I can track room occupancy, manage payments, and send announcements digitally—no more manual paperwork!",
      avatar: sanjay,
    },
    {
      name: "Comfort Stay PG",
      role: "Priya Sharma – Bangalore",
      title: "Transparent Rent Collection",
      content:
        "With Innfo, I get rent reminders and digital receipts for every tenant. It’s helped me maintain transparency and trust with residents.",
      avatar: women1,
    },
    {
      name: "Urban Nest PG",
      role: "Vikram Varma – Hyderabad",
      title: "Effortless Communication",
      content:
        "Instant announcements and notifications for residents mean I spend less time chasing information. Everything is organized and professional.",
      avatar: varma,
    },
    {
      name: "Serenity PG",
      role: "Anita Reddy – Chennai",
      title: "Better Decision Making",
      content:
        "Innfo’s analytics on occupancy and payments help me make informed decisions about pricing and room availability. It’s a game-changer.",
      avatar: women2,
    },
    {
      name: "Cozy Corner PG",
      role: "Karthik – Pune",
      title: "Hassle-free Onboarding",
      content:
        "Digital agreements and onboarding through the app mean new residents move in smoothly. Less paperwork, fewer delays, and happy tenants.",
      avatar: Bhai,
    },
    {
      name: "Royal Residency PG",
      role: "Sanjay Kumar – Mumbai",
      title: "Trusted & Reliable",
      content:
        "I no longer worry about missed payments or miscommunication. Innfo keeps everything transparent, organized, and easily accessible.",
      avatar: santhosh,
    },
  ];


  return (
    <section className="py-16 bg-gray-100">
      <div className="container px-4 mx-auto">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-16">
            <motion.div
              className="lg:w-[30%]"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="inline-block bg-[#5c0c99]/10 text-[#5c0c99] px-4 py-1 rounded-full text-sm font-medium mb-6">
                Reviews
              </div>
              <h2 className="text-[1.75rem] leading-[1.15] font-bold text-gray-900 mb-4">
                Loved by Residents and Owners
              </h2>
              <p className="text-gray-600 mb-10">
                Innfo improves daily living with transparent communication, digital records, and modern conveniences.
              </p>

              <Button
                onClick={() => router.push("/download")}
                className="hidden sm:flex items-center gap-2 px-8 py-6 text-white text-lg font-semibold rounded-lg bg-[#5c0c99] hover:bg-purple-700 transition-colors cursor-pointer"
              >
                Download App
                <ArrowRight className="h-5 w-5" />
              </Button>

              <div className="flex gap-3 mt-10 ">
                <button
                  onClick={scrollPrev}
                  className="w-12 h-12 rounded-full bg-white cursor-pointer flex items-center justify-center shadow-sm hover:shadow-md transition-all disabled:opacity-40"
                  disabled={!prevBtnEnabled}
                  aria-label="Previous testimonials"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-700" />
                </button>
                <button
                  onClick={scrollNext}
                  className="w-12 h-12 rounded-full bg-white cursor-pointer flex items-center justify-center shadow-sm hover:shadow-md transition-all disabled:opacity-40"
                  disabled={!nextBtnEnabled}
                  aria-label="Next testimonials"
                >
                  <ArrowRight className="h-5 w-5 text-[#5c0c99]" />
                </button>
              </div>
            </motion.div>

            <div className="lg:w-[70%]">
              <div
                className="overflow-hidden"
                ref={emblaRef}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className="flex">
                  {testimonials.map((testimonial, index) => (
                    <div
                      key={index}
                      className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-4"
                    >
                      <motion.div
                        className="bg-white p-6 rounded-xl shadow-sm h-full"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 relative">
                            <Image
                              src={testimonial.avatar || "/placeholder.svg"}
                              alt={testimonial.name}
                              fill
                              className="rounded-full object-cover"
                              sizes="(max-width: 768px) 48px, 48px"
                              priority
                            />
                          </div>
                          <div>
                            <h3 className="font-semibold text-[#5c0c99] ">{testimonial.name}</h3>
                            <p className="text-sm text-gray-600">{testimonial.role}</p>
                          </div>
                        </div>
                        <div className="flex gap-1 mb-3" aria-label="5 star rating">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                          ))}
                        </div>
                        <h4 className="font-semibold mb-2 text-gray-800">{testimonial.title}</h4>
                        <p className="text-gray-600">{testimonial.content}</p>
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex justify-center sm:hidden">
                <Button
                  onClick={() => router.push("/download")}
                  className="flex items-center gap-2 px-8 py-6 text-white text-lg font-semibold rounded-lg bg-[#5c0c99] hover:bg-purple-700 transition-colors"
                >
                  Download App
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
