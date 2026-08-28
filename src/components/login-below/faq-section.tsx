"use client";

import { useState, useEffect } from "react";
import { ArrowRightIcon, ArrowUpIcon } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";

interface FAQ {
  question: string;
  answer: string;
}

interface APIFaqResponse {
  faq_id: number;
  question: string;
  answer: string;
  category: string;
  status: number;
  created_date: string;
}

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
        <h3
          className={`text-base md:text-lg font-bold transition-colors ${isOpen ? "text-[#5c0c99]" : "text-gray-900"
            }`}
        >
          {question}
        </h3>
        <div className="ml-4">
          {isOpen ? (
            <ArrowUpIcon className="w-5 h-5 text-[#5c0c99] transition-transform rotate-180" />
          ) : (
            <ArrowRightIcon className="w-5 h-5 text-[#5c0c99] hover:text-purple-600 transition-colors" />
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
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    const fetchFAQs = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('https://innfo.top/App/api.php?gofor=faqlist');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data: APIFaqResponse[] = await response.json();
        
        if (!ignore) {
          // Filter active FAQs and map to component format
          const activeFaqs = data
            .filter(faq => faq.status === 1)
            .map(faq => ({
              question: faq.question,
              answer: faq.answer
            }));
          
          setFaqs(activeFaqs);
          setLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Failed to fetch FAQs');
          setLoading(false);
        }
      }
    };

    fetchFAQs();

    return () => {
      ignore = true;
    };
  }, []);

  // Loading state
  if (loading) {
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
              {[...Array(5)].map((_, index) => (
                <div key={index} className="rounded-2xl bg-[#f9f9f9] border border-transparent">
                  <div className="flex items-center justify-between px-6 py-8 w-full">
                    <div className="h-6 bg-gray-300 rounded animate-pulse w-3/4"></div>
                    <div className="w-5 h-5 bg-gray-300 rounded animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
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

            <div className="lg:col-span-8">
              <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center">
                <p className="text-red-600">Failed to load FAQs: {error}</p>
                <button 
                  onClick={() => window.location.reload()} 
                  className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Main render with FAQ data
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
