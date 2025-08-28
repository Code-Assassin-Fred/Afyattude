import React from 'react';
import Image from 'next/image';
import { Shield } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <section className="pt-20 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About Afyattude
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            We believe true health begins with understanding the body's most powerful hormone – 
            <span className="font-semibold text-blue-600"> insulin</span>. Our mission is to empower 
            individuals and families to reclaim vitality, prevent disease, and live with energy through 
            <span className="font-semibold text-green-600"> sustainable lifestyle changes</span> rooted in science.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-blue-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Philosophy & Why We Exist</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Philosophy</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Health is not about restriction or quick fixes – it's about <span className="font-semibold text-green-600">freedom</span>. 
                  At Afyattude, we give you the tools, knowledge, and confidence to take control of your health at your own pace.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mt-4">
                  We walk with you on a journey that respects your lifestyle while guiding you to make smart choices 
                  that unlock your body's natural ability to heal and thrive.
                </p>
              </div>
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-green-100 rounded-full flex items-center justify-center">
                  <Shield className="w-16 h-16 text-blue-600" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">The Challenge</h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Metabolic diseases like diabetes, hypertension, and obesity are on the rise – but they are not inevitable.
              </p>
              
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Solution</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                By tackling the root cause – <span className="font-semibold text-red-600">insulin resistance</span> – 
                we help people prevent and, in many cases, reverse these conditions.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                A world where more people live vibrant, healthy lives free from the burden of chronic illness.
              </p>
              <div className="mt-6 p-4 bg-white rounded-lg shadow-sm">
                <p className="text-sm text-gray-600 italic">
                  "Prevention is better than cure, and understanding is better than restriction."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

<section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
    <div className="relative w-full h-96 overflow-hidden rounded-2xl shadow-lg">
      <Image 
        src="/founder.jpg" 
        alt="Founder - Joseph" 
        width={400} // Set a specific width
        height={600} // Maintain aspect ratio (adjust based on your image)
        className="object-cover w-full h-auto"
        priority
      />
    </div>

    <div>
      <h3 className="text-3xl font-bold text-gray-900 mb-4">Meet Joseph</h3>
      <p className="text-lg text-gray-700 leading-relaxed mb-6">
        A registered nurse, health economist, and Insulin IQ certified health coach, Joseph brings 
        over 20 years of experience in healthcare and policy-level health improvements. Joseph 
        combines practical insights with expert knowledge.
      </p>
      <h4 className="text-2xl font-semibold text-gray-900 mb-3">Personal Journey</h4>
      <p className="text-lg text-gray-700 leading-relaxed">
        Motivated by personal experiences and his daughter's encouragement, Joseph became certified 
        in Insulin IQ's nutrition and lifestyle strategies. He specializes in reversing insulin 
        resistance and achieving lifelong insulin control for better health.
      </p>
    </div>
  </div>
</section>

    </div>
  );
};

export default AboutPage;
