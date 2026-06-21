"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Sparkles, Send } from "lucide-react";
import { faqData, FAQ } from "@/data/faqData";
import { siteConfig } from "@/data/siteConfig";

type ChatMessage = {
  id: string;
  sender: "user" | "bot";
  text: string;
};

export default function QuickHelp() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial",
      sender: "bot",
      text: "Hi gorgeous! ✨ How can I help you today? Feel free to ask any of the questions below.",
    },
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleQuestionClick = (faq: FAQ) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString() + "_user", sender: "user", text: faq.question },
      { id: Date.now().toString() + "_bot", sender: "bot", text: faq.answer },
    ]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="mb-4 w-[350px] max-w-[calc(100vw-3rem)] bg-background border border-foreground/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            style={{ maxHeight: "600px", height: "70vh" }}
          >
            {/* Header */}
            <div className="bg-primary text-primary-foreground p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles size={18} />
                <h3 className="font-serif font-medium text-lg">Quick Help</h3>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
              {messages.map((msg) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                      msg.sender === "user"
                        ? "bg-foreground text-background rounded-tr-sm"
                        : "bg-background border border-foreground/10 text-foreground rounded-tl-sm shadow-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Questions Container */}
            <div className="p-4 bg-background border-t border-foreground/10 flex flex-col gap-2 overflow-y-auto max-h-[30%]">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Frequently Asked</p>
              <div className="flex flex-wrap gap-2">
                {faqData.map((faq) => (
                  <button
                    key={faq.id}
                    onClick={() => handleQuestionClick(faq)}
                    className="text-left text-xs bg-muted hover:bg-primary/10 hover:text-primary transition-colors border border-transparent rounded-full px-3 py-1.5 whitespace-nowrap"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="p-4 bg-muted/50 border-t border-foreground/10 text-center">
              <p className="text-xs text-muted-foreground mb-2">Need More Help?</p>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-2.5 rounded-xl text-sm font-medium hover:bg-[#1DA851] transition-colors shadow-sm"
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-foreground text-background shadow-xl rounded-full px-6 py-4 flex items-center gap-2 border border-transparent hover:bg-primary hover:text-primary-foreground transition-colors duration-300 z-50"
      >
        <span className="text-lg">💄</span>
        <span className="font-medium tracking-wide">Quick Help</span>
      </motion.button>
    </div>
  );
}
