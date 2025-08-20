"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import Image from "next/image";
import ChatIcon from "@/assets/login-below/Chat-icon-Qualifit.png";
import LoginChatCard from "./login-chat-card";
import { AnimatePresence, motion } from "framer-motion";

const FloatingChat = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  const toggleChat = useCallback(() => {
    setIsChatOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (chatRef.current && !chatRef.current.contains(event.target as Node)) {
        setIsChatOpen(false);
      }
    };

    if (isChatOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isChatOpen]);

  return (
    <>
      <AnimatePresence initial={false}>
        {!isChatOpen && (
          <motion.div
            key="chat-toggle"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed z-50 print:hidden"
            style={{ bottom: 46, right: 20 }}
            aria-live="polite"
          >
            <Button
              id="movable-chat-button"
              // variant="outline"
              size="icon"
              className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-shadow"
              onClick={toggleChat}
              aria-label="Open Innfo Assistant chat"
            >
              <Image
                src={ChatIcon || "/placeholder.svg"}
                alt="Innfo Assistant"
                width={60}
                height={60}
                className="w-14 h-14"
                priority
              />
            </Button>
            {/* <div className="mt-2 text-xs text-muted-foreground text-center">
              Need help?
            </div> */}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            key="chat-panel"
            ref={chatRef}
            className="fixed right-4 bottom-11 z-50 w-full max-w-[350px] md:max-w-sm lg:max-w-md sm:right-4"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            aria-label="Innfo Assistant chat panel"
          >
            <LoginChatCard onClose={toggleChat} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingChat;
