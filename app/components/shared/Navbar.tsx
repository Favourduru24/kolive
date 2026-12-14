'use client';
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { navigation } from "@/libs/contents/data";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relativ z-50 w-full bg-surface sticky top-0">
      <div className="section-container">
        <nav className="flex h-[76px] items-center justify-between">

          {/* Logo */}
          <a href="/" className="flex items-center gap-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-lg font-black text-white">
             <Image src={'/images/images2.jpeg'} width={500} height={500} alt="Ave Maria Logo"/>
            </span>

            <div className="flex flex-col gap-">
            <span className="text-[19px] font-black tracking-tight">
            Ave Maria 
            </span>

            <span className="text-[19px] font-black tracking-tight hidden sm:inline-block">
            International Academy
            </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[13px] font-bold text-ink-soft transition-colors hover:text-brand-primary"
              >
                {item.name}
              </a>
            ))}

            {/* <button className="flex items-center gap-1 text-[11px] font-bold text-ink-soft">
              Pages <ChevronDown size={12} />
            </button> */}
          </div>

          {/* Contact */}
          <a
            href="#contact"
            className="hidden rounded-full bg-ink px-6 py-3 text-[11px] font-extrabold text-white transition-all hover:bg-brand-primary sm:inline-flex"
          >
            Contact Us
          </a>

          {/* Mobile Menu */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 lg:hidden"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>

        {isOpen && (
          <div className="absolute left-0 right-0 top-full border-t border-ink/5 bg-surface px-6 py-6 shadow-soft lg:hidden">
            <div className="flex flex-col gap-5">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-bold text-ink"
                >
                  {item.name}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="primary-button"
              >
                Contact Us
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}