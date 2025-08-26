import React from 'react';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-r from-[#1f3a52] via-[#4a6378] to-[#a7c0d8] flex items-center px-4 lg:px-8 py-16">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Column - Content */}
          <div className="lg:pr-8 text-center lg:text-left">
            
            {/* Headline */}
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white mb-4 leading-tight tracking-tight">
              Afyattude! – Your Path to Better Health
            </h1>

            {/* Body Text */}
            <div className="text-slate-100 text-sm sm:text-base leading-relaxed mb-8 space-y-4">
              <p>
                Afyattude empowers you to reclaim vitality through sustainable lifestyle changes. 
                At the heart of this program is the management of hormone insulin to optimize your 
                health and/or reverse any existing metabolic diseases.
              </p>
              
              <p>
                Metabolic health is the foundation of overall wellness. By understanding and managing 
                insulin – the master hormone that controls how your body processes energy – you can 
                unlock your body's natural ability to heal, thrive, and maintain optimal health 
                throughout your life.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold text-base hover:bg-blue-800 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl shadow-blue-900/30">
                Get Started
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold text-base hover:bg-[#a7c0d8] hover:border-[#a7c0d8] transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="flex flex-col items-center lg:items-end">
            <Image
              src="/Insulin resistance.png"
              alt="Insulin resistance illustration - metabolic health and wellness"
              width={500}
              height={600}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;