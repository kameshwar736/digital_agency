import Image from "next/image";

import React from 'react'

const Hero = () => {
  return (
    <>
      <section
      id="hero"
      className="min-h-screen bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center fixed top-0 left-0 w-full h-screen z-0"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div>
          <p className="text-yellow-300 font-semibold mb-2 text-2xl">
            We Creatorz
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            We Build Beautiful Digital Experiences
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            We create modern websites, branding, and digital solutions
            that help businesses grow online.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Get Started
            </button>

            <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-indigo-600 transition">
              View Work
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <Image
            src="/hero.png"
            alt="Hero"
            width={500}
            height={500}
            priority
          />
        </div>

      </div>
    </section>
    </>
  )
}

export default Hero