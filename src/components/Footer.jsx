import React from "react";
import { FiFacebook, FiInstagram, FiLinkedin, FiYoutube } from "react-icons/fi";
import { FiGlobe, FiMail, FiPhone } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-[#021b2f] text-white pt-14 pb-6 mt-16">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        {/* Top: columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-white/10 pb-10">
          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide mb-4 text-white/90">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  About Upsell AI
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Partner program
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide mb-4 text-white/90">
              Support
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Help center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Docs & guides
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Status page
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact support
                </a>
              </li>
            </ul>
          </div>

          {/* Follow us */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide mb-4 text-white/90">
              Follow us
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full border border-white/30 flex items-center justify-center">
                  <FiFacebook className="text-white/80" />
                </span>
                <a href="#" className="hover:text-white transition-colors">
                  Facebook
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full border border-white/30 flex items-center justify-center">
                  <FiLinkedin className="text-white/80" />
                </span>
                <a href="#" className="hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full border border-white/30 flex items-center justify-center">
                  <FiInstagram className="text-white/80" />
                </span>
                <a href="#" className="hover:text-white transition-colors">
                  Instagram
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full border border-white/30 flex items-center justify-center">
                  <FiYoutube className="text-white/80" />
                </span>
                <a href="#" className="hover:text-white transition-colors">
                  YouTube
                </a>
              </li>
            </ul>
          </div>

          {/* Contact us */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide mb-4 text-white/90">
              Contact us
            </h3>
            <ul className="space-y-3 text-sm text-white/75 mb-5">
              <li className="flex items-center gap-3">
                <FiPhone className="text-white/70" />
                <span>+1 (929) 237‑1255</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-white/70" />
                <a
                  href="mailto:support@upsellai.app"
                  className="hover:text-white transition-colors"
                >
                  support@upsellai.app
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiGlobe className="text-white/70" />
                <span>English</span>
              </li>
            </ul>

            <ul className="space-y-1 text-xs text-white/60">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of use
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Cookie policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-4 text-xs text-white/60 gap-2">
          <p>© {new Date().getFullYear()} Upsell AI. All rights reserved.</p>
          <p className="text-white/50">
            Built for modern Shopify brands using intelligent upsell funnels.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
