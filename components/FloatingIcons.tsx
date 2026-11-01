'use client';

import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { DEFAULT_STORE_WHATSAPP } from '@/utils/whatsapp';
import { useSettings } from '@/context/SettingsContext';

export default function FloatingIcons() {
  const { settings } = useSettings();
  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate how close the user is to the bottom of the page
      const scrollPosition = window.innerHeight + window.scrollY;
      const threshold = document.documentElement.scrollHeight - 100;
      setIsAtBottom(scrollPosition >= threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappNumber = (
    settings?.whatsappNumber ||
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    DEFAULT_STORE_WHATSAPP
  ).replace(/[^0-9]/g, '');

  const messageText = `Hi Stylish Fox! 👋\n\nI’m interested in your clothing collection and would like to know more about your products.\n\nCould you please share the available collections, prices and current offers?\n\nThanks.`;

  const enquiryUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText)}`;

  return (
    <div
      className={`fixed right-6 z-50 transition-all duration-300 ease-in-out ${
        isAtBottom ? 'bottom-21 sm:bottom-21' : 'bottom-6'
      }`}
    >
      <a
        href={enquiryUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Stylish Fox on WhatsApp"
        className="bg-[#25D366] hover:bg-[#1ebd59] text-black p-3.5 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center justify-center cursor-pointer border-2 border-black/40 group"
      >
        <MessageCircle className="w-7 h-7 fill-black" />
        <span className="sr-only">WhatsApp Chat</span>
      </a>
    </div>
  );
}
