"use client";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useMotionValueEvent,
  useInView,
} from "framer-motion";
import { useEffect, useState, useRef } from "react";

function Counter({ from = 0, to }: { from?: number; to: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.floor(latest));
  const [display, setDisplay] = useState(from);

  useMotionValueEvent(rounded, "change", (latest) => {
    setDisplay(latest);
  });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, {
        duration: 3,
        ease: [0.16, 1, 0.3, 1],
      });
      return controls.stop;
    }
  }, [to, count, isInView]);

  return <span ref={ref}>{display}</span>;
}

export default function OurApproach() {
  return (
    <section className="py-16 bg-white rounded-bl-[3rem] relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-10 text-blue-600"
        >
          Our Approach
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-80 w-full"
          >
            <div className="block md:hidden relative h-80 w-full">
              <Image
                src="/mobile-approach.png"
                alt="Our Approach Mobile"
                fill
                className="object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div className="hidden md:block relative h-80 w-full">
              <Image
                src="/Approach 2.png"
                alt="Our Approach Desktop"
                fill
                className="object-cover rounded-2xl shadow-lg"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-700 text-lg leading-relaxed">
              Afyattude is more than a program! It's a personal journey toward
              reclaiming your health and joy. It adapts to your unique lifestyle,
              offering freedom and flexibility as you take control of insulin,
              one smart choice at a time. With simple, science-rooted tools and
              guidance, you'll rediscover your strength, rebuild trust in your
              body, and feel confident living the vibrant life you deserve.
            </p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { staggerChildren: 0.2, duration: 0.6 },
                },
              }}
              viewport={{ once: true }}
              className="mt-8 flex flex-col md:grid md:grid-cols-3 gap-4 text-center"
            >
              {[{ to: 1500, label: "Patients" }, { to: 20, label: "Years" }, { to: 5, label: "Countries" }].map(
                (item, i) => (
                  <motion.div
                    key={i}
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                  >
                    <p className="text-2xl font-bold text-blue-600">
                      <Counter to={item.to} />+
                    </p>
                    <p className="text-gray-600">{item.label}</p>
                  </motion.div>
                )
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
