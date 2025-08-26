import Link from 'next/link';

const Footer = () => {
  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/mission', label: 'Mission' },
    { href: '/appointment', label: 'Appointments' },
    { href: '/contact', label: 'Contact' },
    { href: '/about', label: 'About' },
    { href: '/events', label: 'Events' },
  ];

  return (
    <footer className="bg-slate-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Section - Brand */}
          <div className="space-y-4">
            <h3 className="text-3xl font-bold text-white">Afyattude</h3>
            <p className="text-gray-300 italic leading-relaxed">
              "Empowering you to reclaim vitality through sustainable lifestyle changes."
            </p>
          </div>

          {/* Center Section - Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xl font-semibold text-white">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-300 hover:text-white hover:underline underline-offset-4 transition-colors duration-200 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Section - Contact */}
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
                  <p>Suite 9, AACC, Waiyaki Way</p>
                  <p>Westlands, Nairobi Kenya</p>
                  <p>PO Box 18912-001 Nairobi</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Developer Credit */}
        <div className="border-t border-slate-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Afyattude. All rights reserved.
            </div>
            <div className="text-gray-400 text-sm">
              Developer: <span className="text-blue-400 font-medium">Fusion Labs</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;