import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import React from "react";
import "./Footer.css";


export default function Footer() {
  const mediaLinks = [
    "Avici Properties Wins Best Developer Award 2024",
    "Luxury Living: Avici's Newest Villa Project",
    "Avici Properties Expands to New Locations",
    "Sustainable Development: Avici's Green Initiative",
    "Avici Wins Customer Service Excellence Award"
  ];

  const communityLinks = [
    "Avici Foundation Education Program",
    "Avici Youth Empowerment Initiative",
    "Avici Green City Project",
    "Avici Community Housing Program",
    "Avici Sports Development Sponsorship"
  ];

  const socialLinks = [
    { icon: <Instagram size={20} />, label: "Instagram", url: "#" },
    { icon: <Facebook size={20} />, label: "Facebook", url: "#" },
    { icon: <Twitter size={20} />, label: "Twitter", url: "#" },
    { icon: <Youtube size={20} />, label: "YouTube", url: "#" }
  ];

  return (
    <footer className="relative text-white bg-[#0b2c4a]" role="contentinfo">

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">

        {/* Main Grid */}
        <div className="grid grid-cols-3 gap-8 lg:gap-12">

          {/* Media Section */}
          <div>
            <h3 className="text-base lg:text-lg font-semibold tracking-wide mb-4 lg:mb-6 uppercase">
              In the Media
            </h3>
            <nav aria-label="Media articles">
              <ul className="space-y-2.5 lg:space-y-3">
                {mediaLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-sm text-white hover:text-gray-300 transition-colors duration-200 inline-block"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Community Section */}
          <div>
            <h3 className="text-base lg:text-lg font-semibold tracking-wide mb-4 lg:mb-6 uppercase">
              Community Outreach
            </h3>
            <nav aria-label="Community programs">
              <ul className="space-y-2.5 lg:space-y-3">
                {communityLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-sm text-white hover:text-gray-300 transition-colors duration-200 inline-block"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social Media Section */}
          <div>
            <h3 className="text-base lg:text-lg font-semibold tracking-wide mb-4 lg:mb-6 uppercase">
              Follow Us
            </h3>
            <div className="flex gap-3 lg:gap-4">
              {socialLinks.map((social, index) => (
                <SocialIcon 
                  key={index} 
                  icon={social.icon} 
                  label={social.label}
                  url={social.url}
                />
              ))}
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/20 my-10 lg:my-12"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-gray-400">
          <p>© {new Date().getFullYear()} AVICI PROPERTIES. All Rights Reserved.</p>
          <p>Designed & Maintained by Ghost||Code 2026</p>
        </div>

      </div>
    </footer>
  );
}

function SocialIcon({ icon, label, url }) {
  return (
    <a
      href={url}
      aria-label={label}
      className="w-10 h-10 rounded-full bg-transparent text-white flex items-center justify-center
                 hover:scale-110 hover:bg-white hover:text-[#0b2c4a] transition-all duration-200
                 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0b2c4a]"
    >
      {icon}
    </a>
  );
}
