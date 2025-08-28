"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";

const MotionLink = motion(Link);

const Hero: React.FC = () => {
  const [showText, setShowText] = useState(true);
  const [firstCycle, setFirstCycle] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (firstCycle) {
      // First cycle: 4s text → 10s image
      if (showText) {
        timer = setTimeout(() => {
          setShowText(false);
          setFirstCycle(false);
        }, 4000);
      }
    } else {
      // Subsequent cycles: 10s each
      timer = setTimeout(() => setShowText((prev) => !prev), 10000);
    }

    return () => clearTimeout(timer);
  }, [showText, firstCycle]);

  // Explicitly type variants
  const variants: Variants = {
    enter: (direction: "left" | "right") => ({
      x: direction === "left" ? 100 : -100,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (direction: "left" | "right") => ({
      x: direction === "left" ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <section className="min-h-[60vh] bg-gradient-to-r from-[#1f3a52] via-[#4a6378] to-[#a7c0d8] flex items-center px-4 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* MOBILE alternating logic */}
          <div className="block lg:hidden relative w-full h-[460px] overflow-hidden">
            <AnimatePresence custom={showText ? "left" : "right"}>
              {showText ? (
                <motion.div
                  key="text"
                  className="absolute inset-0 flex flex-col justify-center text-center"
                  custom="left"
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <h1 className="font-poppins text-2xl sm:text-3xl font-bold mb-6 leading-snug tracking-tight text-white drop-shadow-lg">
                    Your Path to Better Health
                  </h1>
                  <div className="text-slate-100 text-sm sm:text-base leading-relaxed mb-8 space-y-4 px-2">
                    <p>
                      Afyattude empowers individuals and organizations to reclaim vitality
                      through sustainable lifestyle changes. At the core is insulin the
                      master hormone that drives energy and metabolic health.
                    </p>
                    <p>
                      By learning to optimize insulin, we help people and teams prevent or
                      reverse metabolic conditions, boost long-term health, and unlock the
                      body’s natural ability to thrive.
                    </p>
                  </div>

                  {/* Buttons mobile (stack full width) */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center w-full px-4">
                    <MotionLink
                      href="/contact"
                      whileHover={{
                        y: -4,
                        scale: 1.05,
                        boxShadow: "0px 8px 20px rgba(30,58,138,0.5)",
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold text-base hover:bg-blue-800 transition-all duration-300 text-center w-full sm:w-auto"
                    >
                      Get Started
                    </MotionLink>
                    <MotionLink
                      href="/appointment"
                      whileHover={{
                        y: -4,
                        scale: 1.05,
                        boxShadow: "0px 8px 20px rgba(255,255,255,0.4)",
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold text-base hover:bg-[#a7c0d8] hover:border-[#a7c0d8] transition-all duration-300 text-center w-full sm:w-auto"
                    >
                      Book Appointment
                    </MotionLink>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="image"
                  className="absolute inset-0 flex justify-center items-center"
                  custom="right"
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <Image
                    src="/Insulin resistance.png"
                    alt="Insulin resistance illustration - metabolic health and wellness"
                    width={350}
                    height={400}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* DESKTOP view shows both at once */}
          <motion.div
            className="hidden lg:block lg:pr-8 text-left"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-poppins text-4xl font-bold mb-6 leading-snug tracking-tight text-white drop-shadow-lg">
              Your Path to Better Health
            </h1>
            <div className="text-slate-100 text-base leading-relaxed mb-8 space-y-4">
              <p>
                Afyattude empowers individuals and organizations to reclaim vitality
                through sustainable lifestyle changes. At the core is insulin the
                master hormone that drives energy and metabolic health.
              </p>
              <p>
                By learning to optimize insulin, we help people and teams prevent or
                reverse metabolic conditions, boost long-term health, and unlock the
                body’s natural ability to thrive.
              </p>
            </div>

            {/* Buttons desktop */}
            <div className="flex flex-col sm:flex-row gap-4 justify-start w-full">
              <MotionLink
                href="/contact"
                whileHover={{
                  y: -4,
                  scale: 1.05,
                  boxShadow: "0px 8px 20px rgba(30,58,138,0.5)",
                }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold text-base hover:bg-blue-800 transition-all duration-300 text-center w-full sm:w-auto"
              >
                Get Started
              </MotionLink>
              <MotionLink
                href="/appointment"
                whileHover={{
                  y: -4,
                  scale: 1.05,
                  boxShadow: "0px 8px 20px rgba(255,255,255,0.4)",
                }}
                transition={{ type: "spring", stiffness: 300 }}
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold text-base hover:bg-[#a7c0d8] hover:border-[#a7c0d8] transition-all duration-300 text-center w-full sm:w-auto"
              >
                Book Appointment
              </MotionLink>
            </div>
          </motion.div>

          <motion.div
            className="hidden lg:flex justify-end"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <Image
              src="/Insulin resistance.png"
              alt="Insulin resistance illustration - metabolic health and wellness"
              width={500}
              height={600}
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
