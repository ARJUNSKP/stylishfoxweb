import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Truck, RotateCcw, MessageCircle, Shirt } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-gray-800 text-gray-400 py-12 md:py-16 px-2 md:px-[2rem]">
      <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        
        {/* Brand & Address */}
        <div className="space-y-6">
          <div className="relative w-40 h-16">
            <Image 
              src="/logo.png" 
              alt="Stylish Fox Logo" 
              fill 
              className="object-contain object-left" 
            />
          </div>
          <div className="text-sm space-y-1">
            <p className="text-gray-300 leading-tight">
              <strong>Address:</strong><br />
              Stylish Fox<br />
              Mattakkara, Kottayam<br />
              Kerala 686564, India
            </p>
            <p className="text-gray-300 pt-1">
              <strong>Email:</strong>{' '}
              <a href="mailto:Stylishfoxofficial@gmail.com" className="hover:text-[#fef08a] transition-colors">
                Stylishfoxofficial@gmail.com
              </a>
            </p>
            <p className="text-gray-300">
              <strong>Phone:</strong>{' '}
              <a href="tel:+917012067285" className="hover:text-[#fef08a] transition-colors">
                +91 7012067285
              </a>
            </p>
          </div>
        </div>

        {/* Links & Support (Side-by-side on mobile) */}
        <div className="grid grid-cols-2 gap-4 md:contents">
          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold tracking-wider">QUICK LINKS</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-[#fef08a] transition-colors">Home</Link></li>
              <li><Link href="/about-us" className="hover:text-[#fef08a] transition-colors">About Us</Link></li>
              <li><Link href="/our-team" className="hover:text-[#fef08a] transition-colors">Our Team</Link></li>
            </ul>
          </div>

          {/* Support & Policies */}
          <div className="space-y-4 text-right md:text-left">
            <h4 className="text-white font-bold tracking-wider">SUPPORT</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/terms" className="hover:text-[#fef08a] transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-[#fef08a] transition-colors">Shipping Policy</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#fef08a] transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Brand Highlights & Promises */}
        <div className="space-y-4">
          <h4 className="text-white font-bold tracking-wider">WHY STYLISH FOX</h4>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Thoughtfully selected fabrics. Contemporary styles. Comfort for every occasion.
          </p>
          <div className="space-y-3 pt-1">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#fef08a] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-white">Quality-Selected Fabrics</p>
                <p className="text-[11px] text-zinc-400">Carefully sourced cotton, rayon and blended fabrics.</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Shirt className="w-4 h-4 text-[#fef08a] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-white">Styles for Every Occasion</p>
                <p className="text-[11px] text-zinc-400">From everyday essentials to distinctive seasonal collections.</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-[#fef08a] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-white">Delivery Across India</p>
                <p className="text-[11px] text-zinc-400">Convenient doorstep delivery to your location.</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MessageCircle className="w-4 h-4 text-[#fef08a] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-white">Personalised WhatsApp Support</p>
                <p className="text-[11px] text-zinc-400">Easy ordering, product enquiries and customer assistance.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
      
      <div className="w-full border-t border-gray-800 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
        <div>
          &copy; {new Date().getFullYear()} Stylish Fox. All rights reserved.
        </div>
        <div>
          <span>Developed &amp; Designed by </span>
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#fef08a] transition-colors font-medium underline underline-offset-4 decoration-zinc-700 hover:decoration-[#fef08a]"
          >
            Arjun
          </a>
        </div>
      </div>
    </footer>
  );
}
