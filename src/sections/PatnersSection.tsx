import Image from 'next/image';
import Link from 'next/link';

const PartnersSection = () => {
  const partners = [
    {
      name: "Green Life Wellness",
      website: "https://greenlifewellness.co.ke",
      logo: "/greenlife.png",
      description: "Comprehensive wellness solutions"
    },
    {
      name: "Insulin IQ",
      website: "https://insuliniq.com",
      logo: "/InsulinIQ.png",
      description: "Smart diabetes management"
    },
    {
      name: "Cerba Lancet Kenya",
      website: "https://cerbalancetafrica.com",
      logo: "/Cerba Lancet.png",
      description: "Advanced diagnostic services"
    },
    {
      name: "PEARL Hospital",
      website: "https://pearlhospital.co.ke",
      logo: "/Pearl Hospital.png",
      description: "Excellence in healthcare"
    },
    {
      name: "DKL",
      website: "https://www.dkl.co.ke/",
      logo: "/dkl.png",
      description: "Innovative and accessible medical laboratory services"
    }
  ];

  return (
    <section className="bg-gradient-to-br from-slate-600 via-slate-500 to-slate-600 py-16 px-4 -mt-12 relative z-0">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Trusted Partners
          </h2>
          <p className="text-base md:text-lg text-white/90 max-w-3xl mx-auto">
            Collaborating with leading healthcare organizations to provide comprehensive care and innovative solutions
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {partners.map((partner, index) => (
            <Link
              key={index}
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-in-out">
                <div className="h-20 w-full flex items-center justify-center mb-4 relative">
                  <div className="w-full h-full relative bg-gray-100 rounded-lg flex items-center justify-center">
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-md font-semibold text-gray-800 mb-1 group-hover:text-teal-600 transition-colors">
                    {partner.name}
                  </h3>
                  <p className="text-gray-600 text-xs mb-2">
                    {partner.description}
                  </p>
                  <div className="inline-flex items-center text-teal-600 font-medium text-xs group-hover:text-teal-700 transition-colors">
                    Visit Website
                    <svg 
                      className="ml-1 w-3 h-3 transform group-hover:translate-x-0.5 transition-transform" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-white/80 text-lg">
            Interested in partnering with us?{' '}
            <Link 
              href="/contact" 
              className="text-white font-semibold hover:underline transition-all"
            >
              Get in touch
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
