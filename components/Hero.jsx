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

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 text-white md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-2 text-2xl font-semibold text-yellow-400">We Creatorz</p>

          <h1 className="text-5xl font-bold leading-tight md:text-6xl">
            We Build Beautiful Digital Experiences
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            We create modern websites, branding, and digital solutions that help
            businesses grow online.
          </p>

          <div className="mt-8 flex gap-4">
            {/* <button className="rounded-lg bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200">
              
            </button> */}
            <a href="#contact" className="rounded-lg bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200">
              Get Started
            </a>

            {/* <button className="rounded-lg border border-white px-6 py-3 transition hover:bg-white hover:text-black">
              View Work
            </button> */}

            <a href="#portfolio" className="rounded-lg border border-white px-6 py-3 transition hover:bg-white hover:text-black ">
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