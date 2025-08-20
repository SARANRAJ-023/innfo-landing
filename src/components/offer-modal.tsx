"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import popupImage from "@/assets/login-below/Popup.webp";
import { motion, AnimatePresence } from "framer-motion";

export default function OfferPopUp() {
  const [isOpen, setIsOpen] = useState(true);
  const router = useRouter();
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 sm:p-6">
          <motion.div
            ref={modalRef}
            initial={{
              opacity: 0,
              y: typeof window !== "undefined" && window.innerWidth < 640 ? 100 : -20,
              scale: typeof window !== "undefined" && window.innerWidth >= 640 ? 0.95 : 1,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.4, ease: "easeOut" },
            }}
            exit={{
              opacity: 0,
              y: typeof window !== "undefined" && window.innerWidth < 640 ? 100 : -20,
              scale: typeof window !== "undefined" && window.innerWidth >= 640 ? 0.95 : 1,
              transition: { duration: 0.3, ease: "easeIn" },
            }}
            className="bg-white w-full max-w-md sm:max-w-xl rounded-lg overflow-hidden relative"
            role="dialog"
            aria-modal="true"
            aria-labelledby="innfo-offer-title"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white z-10"
              aria-label="Close offer"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="relative w-full aspect-[16/9]">
              <Image
                src={popupImage || "/placeholder.svg"}
                alt="Innfo Launch Offer"
                fill
                className="object-cover object-center w-full h-full"
                priority
              />
            </div>

            <div className="p-6 sm:p-8 text-center">
              <h2 id="innfo-offer-title" className="text-2xl sm:text-3xl font-semibold mb-2 text-gray-800">
                Digitize Your PG with Innfo
              </h2>
              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                Launch special: streamline room management, onboarding, rent, visitor logs and more. Transparent, fast, and secure.
              </p>

              <Button
                className="w-full bg-[#52018E] hover:bg-[#3e066b] text-white rounded-full py-5 sm:py-6 text-sm sm:text-base"
                onClick={() => {
                  router.push("/book-now");
                  setIsOpen(false);
                }}
              >
                Start Free — Set Up in Minutes
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
