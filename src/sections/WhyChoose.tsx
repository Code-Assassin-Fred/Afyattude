import React from 'react';

const WhyChooseUs = () => {
  return (
    <section className="bg-gradient-to-br from-slate-600 via-slate-500 to-slate-600 py-16 px-4 -mt-12 relative z-0">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-left mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Why Choose <span className="text-gray-800">Afyattude?</span>
          </h2>
          <p className="text-base md:text-lg text-slate-100 max-w-2xl">
            Afyattude empowers you to reclaim vitality through sustainable lifestyle changes and metabolic wellness.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1 - Expert Guidance */}
          <div className="bg-gradient-to-br from-slate-500 to-slate-600 rounded-2xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <div className="mb-6">
              <img 
                src="/Impact1.jpg" 
                alt="Expert Health Guidance" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            </div>
            <h3 className="text-2xl font-bold mb-4">Expert Health Guidance</h3>
            <p className="text-slate-100 leading-relaxed">
              Our science-rooted approach focuses on insulin management - the master hormone that controls how your body processes energy and maintains optimal health.
            </p>
          </div>

          {/* Card 2 - Personalized Journey */}
          <div className="bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <div className="mb-6">
              <img 
                src="/Impact2.jpg" 
                alt="Family Health Journey" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            </div>
            <h3 className="text-2xl font-bold mb-4">Personalized Health Journey</h3>
            <p className="text-slate-100 leading-relaxed">
              Afyattude adapts to your unique lifestyle, offering freedom and flexibility as you take control of insulin, one smart choice at a time.
            </p>
          </div>

          {/* Card 3 - Sustainable Results */}
          <div className="bg-gradient-to-br from-slate-500 to-slate-600 rounded-2xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform duration-300 md:col-span-2 lg:col-span-1">
            <div className="mb-6">
              <img 
                src="/Impact3.jpg" 
                alt="Meal Planning and Lifestyle" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            </div>
            <h3 className="text-2xl font-bold mb-4">Sustainable Lifestyle Changes</h3>
            <p className="text-slate-100 leading-relaxed">
              With simple, science-rooted tools and guidance, you'll rediscover your strength and rebuild trust in your body for lasting metabolic health.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;