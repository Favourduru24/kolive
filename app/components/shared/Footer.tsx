
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import Image from "next/image";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about" },
      { name: "Admission", href: "/admission" },
      { name: "Gallery", href: "/gallary" },
      { name: "Blog", href: "/#blog" },

    ],
  },
  {
    title: "For Parents",
    links: [
      { name: "Daily Schedule", href: "/#schedule" },
      { name: "Parent Updates", href: "/parents" },
      { name: "Contact Us", href: "/#contact" },
      { name: "FAQs", href: "/#faq" },
    ],
  },
  {
    title: "Our Programs",
    links: [
      { name: "Play-Based Learning", href: "#programs" },
      // { name: "Early Language", href: "#programs" },
      // { name: "Creative Discovery", href: "#programs" },
      // { name: "Child Development", href: "#programs" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-border bg-surface">

      <div className="section-container py-14 sm:py-20">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.3fr_2fr] md:gap-16">

          {/* Brand */}
          <div className="max-w-[300px]">

           <a href="/" className="flex items-center gap-4">
                       <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-lg font-black text-white">
                        <Image src={'/images/logo.jpg'} width={500} height={500} alt="Gemstone Logo"/>
                       </span>
           
                       <div className="flex flex-col gap-">
                       <span className="text-[19px] font-black tracking-tight">
                       Gemstone 
                       </span>
           
                       <span className="text-[19px] font-black tracking-tight hidden sm:inline-block">
                       International Academy
                       </span>
                       </div>
              </a>

            <p className="mt-5 text-[16px] font-medium leading-7 text-ink-soft">
              Where little minds grow through play, care and confidence.
              Creating meaningful early learning experiences for every child.
            </p>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-border text-ink transition-all hover:bg-brand-primary hover:text-white"
              >
                I
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-border text-ink transition-all hover:bg-brand-primary hover:text-white"
              >
                F
              </a>

            </div>

          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">

            {footerGroups.map((group) => (
              <div key={group.title}>

                <h3 className="mb-6 text-xs font-black text-ink">
                  {group.title}
                </h3>

                <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-[13px] font-semibold text-ink-soft transition-colors hover:text-brand-primary"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>

              </div>
            ))}

          </div>

        </div>

        {/* Contact Information */}
        <div className="mt-14 grid grid-cols-1 gap-5 border-t border-brand-border pt-8 sm:grid-cols-3">

          <a
            href="mailto:hello@gemstone.com"
            className="flex items-center gap-3 text-[13px] font-semibold text-ink-soft hover:text-brand-primary"
          >
            <Mail size={15} />
            hello@gemstone.com
          </a>

          <a
            href="tel:+10000000000"
            className="flex items-center gap-3 text-[13px] font-semibold text-ink-soft hover:text-brand-primary"
          >
            <Phone size={15} />
            Add your phone number
          </a>

          <div className="flex items-center gap-3 text-[13px] font-semibold text-ink-soft">
            <MapPin size={15} />
            Add your school address
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col justify-between gap-5 border-t border-brand-border pt-7 sm:flex-row sm:items-center">

          <p className="text-[13px] font-semibold text-ink-soft">
            © 2026 Gemstone. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-6">
            <Link
              href="/privacy"
              className="text-[13px] font-semibold text-ink-soft hover:text-brand-primary"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-[13px] font-semibold text-ink-soft hover:text-brand-primary"
            >
              Terms & Conditions
            </Link>
          </div>

        </div>

      </div>

    </footer>
  );
}
