"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

const Footer = () => {
  const [showComingSoon, setShowComingSoon] = useState(false);

  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/appointment', label: 'Appointments' },
    { href: '/contact', label: 'Contact' },
    { href: '/about', label: 'About' },
    { href: '/Resources', label: 'Resources', comingSoon: true },
  ];

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowComingSoon(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <footer className="bg-slate-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-3xl font-bold text-white">Afyattude</h3>
            <p className="text-gray-300 italic leading-relaxed">
              "Empowering you to reclaim vitality through sustainable lifestyle changes."
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xl font-semibold text-white">Quick Links</h4>
            <nav className="grid grid-cols-2 gap-x-8 gap-y-2">
              {quickLinks.map((link) =>
                link.comingSoon ? (
                  <button
                    key={link.href}
                    onClick={() => setShowComingSoon(true)}
                    className="text-gray-300 hover:text-white hover:underline underline-offset-4 transition-colors duration-200 w-fit"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-gray-300 hover:text-white hover:underline underline-offset-4 transition-colors duration-200 w-fit"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-xl font-semibold text-white">Contact</h4>
            <div className="text-gray-300 space-y-3">
              <div className="flex items-start space-x-3">
                <span className="text-blue-400">📞</span>
                <a
                  href="tel:+254739140078"
                  className="hover:text-white transition-colors duration-200"
                >
                  +254 739 140 078
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-blue-400">📍</span>
                <div className="space-y-1">
                  <p>Visit us at KMA Centre, Block B.01</p>
                  <p>Upperhill, Nairobi Kenya</p>
                  <p>PO Box 48502-00100 Nairobi</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Afyattude. All rights reserved.
            </div>
          </div>
        </div>
      </div>

      {/* Coming Soon Modal */}
      {showComingSoon && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center max-w-sm mx-auto">
            <h2 className="text-xl font-bold text-gray-800">Coming Soon</h2>
            <p className="text-gray-600 mt-2">Hang in there</p>
            <button
              onClick={() => setShowComingSoon(false)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
