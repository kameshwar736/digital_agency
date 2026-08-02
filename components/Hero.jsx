"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center fixed top-0 left-0 w-full h-screen z-0"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/bghero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 text-white sm:px-6 md:grid-cols-2 md:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center md:text-left"
        >
          <p className="mb-2 text-xl font-semibold text-yellow-400 sm:text-2xl">We Creatorz</p>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            We Build Beautiful Digital Experiences
          </h1>

          <p className="mt-4 text-base text-gray-200 sm:mt-6 sm:text-lg">
            We create modern websites, branding, and digital solutions that help
            businesses grow online.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <a href="#contact" className="rounded-lg bg-white px-6 py-3 text-center font-semibold text-black transition hover:bg-gray-200">
              Get Started
            </a>

            <a href="#portfolio" className="rounded-lg border border-white px-6 py-3 text-center transition hover:bg-white hover:text-black">
              View Work
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="hidden md:flex md:justify-center"
        >
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;