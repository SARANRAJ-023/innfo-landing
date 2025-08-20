"use client";

import { useState } from "react";
import { ArrowRightIcon, ArrowUpIcon } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "What operations can Innfo help me manage?",
    answer:
      "Innfo centralizes room management, tenant onboarding, digital agreements, rent tracking, visitor logs, announcements, and booking management—saving time and reducing manual errors.",
  },
  {
    question: "Can tenants access information via QR codes or links?",
    answer:
      "Yes. Tenants can scan a QR code or use a shared link to view food plans, gallery, rules, and leave reviews without installing a separate app.",
  },
  {
    question: "How do digital agreements work?",
    answer:
      "Create, send, and sign agreements digitally. Tenants can review terms online and sign securely; a digital copy is stored for both parties for transparency.",
  },
  {
    question: "Does Innfo support rent reminders and receipts?",
    answer:
      "Innfo sends automated rent due reminders and generates digital receipts. You can track payment history and export monthly reports anytime.",
  },
  {
    question: "How does Innfo improve security?",
    answer:
      "Visitor logs, audit trails, and role-based access keep operations transparent. You’ll always know who visited, when, and why.",
  },
  {
    question: "Can admins track bookings and leads?",
    answer:
      "Yes. Innfo helps admins monitor incoming bookings and leads and communicate with residents from a single dashboard.",
  },
  {
    question: "Is onboarding fast for new tenants?",
    answer:
      "Absolutely. With digital forms, e-sign agreements, and room assignment in a few clicks, the onboarding process is fast and frictionless.",
  },
];

const FAQItem = ({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) => {
  return (
    <div className={`rounded-2xl transition-all duration-300 ${"bg-[#f9f9f9]"} border border-transparent hover:border-purple-200`}>
      <button
        className="flex items-center justify-between px-6 py-8 w-full text-left"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${question}`}
      >
        <h3 className="text-base md:text-lg font-bold text-gray-900">{question}</h3>
        <div className="ml-4">
          {isOpen ? (
            <ArrowUpIcon className="w-5 h-5 text-primary transition-transform rotate-180" />
          ) : (
            <ArrowRightIcon className="w-5 h-5 text-primary hover:text-purple-600 transition-colors" />
          )}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            id={`faq-panel-${question}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="px-6 pb-6 text-sm text-gray-700">{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="py-24 bg-white" id="faq">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-stretch">
          <div className="lg:col-span-4 flex flex-col">
            <div className="flex flex-col h-full">
              <span className="inline-block w-fit text-sm font-semibold bg-purple-100 text-purple-600 px-3 py-1 rounded-full mb-4">
                FAQs
              </span>
              <h2 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
                Innfo
                <br />
                Common Questions
              </h2>
              <p className="text-base text-gray-600">
                Everything you need to know about digitizing your PG, hostel, or rental operations with Innfo.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
