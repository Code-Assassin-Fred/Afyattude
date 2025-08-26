import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Mission', href: '/mission' },
    { name: 'Appointments', href: '/appointment' },
    { name: 'Contact', href: '/contact' },
    { name: 'About', href: '/about' },
    { name: 'Events', href: '/events' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-emerald-400 mb-3">Afyattude</h2>
              <p className="text-gray-300 leading-relaxed">
                Empowering you to reclaim vitality through sustainable lifestyle changes.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone size={18} className="text-emerald-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">+254 739 140 078</span>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-emerald-400 mt-1 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>Suite 9, AACC, Waiyaki Way</p>
                  <p>Westlands, Nairobi Kenya</p>
                  <p>PO Box 18912-001 Nairobi</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-sm text-gray-400">
              © 2025 Afyattude. All rights reserved.
            </div>
            <div className="text-sm text-gray-400">
              Developer: <span className="text-emerald-400 font-medium">Fusion Labs</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;