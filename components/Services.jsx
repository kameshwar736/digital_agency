"use client";

import { motion } from "framer-motion";
import { Palette, Code2, Megaphone, Smartphone } from "lucide-react";

const services = [
  {
    icon: <Palette size={42} />,
    image: "/uiux.jpg",
    title: "UI / UX Design",
    desc: "We create beautiful, user-centered interfaces that deliver seamless experiences across web and mobile platforms.",
    features: [
      "User Research",
      "Wireframing",
      "Prototyping",
      "Design Systems",
    ],
  },
  {
    icon: <Code2 size={42} />,
    image: "/webDev.avif",
    title: "Web Development",
    desc: "Modern websites built with React, Next.js, and the latest technologies for speed and scalability.",
    features: [
      "Responsive Design",
      "SEO Friendly",
      "Fast Performance",
      "Clean Code",
    ],
  },
  {
    icon: <Megaphone size={42} />,
    image: "/digital.avif",
    title: "Digital Marketing",
    desc: "Increase your brand visibility through strategic campaigns and measurable digital growth.",
    features: [
      "SEO",
      "Social Media",
      "Brand Strategy",
      "Analytics",
    ],
  },
  {
    icon: <Smartphone size={42} />,
    image: "/mobile.avif",
    title: "App Development",
    desc: "High-quality Android and iOS applications with intuitive design and exceptional performance.",
    features: [
      "Android",
      "iOS",
      "Cross Platform",
      "Maintenance",
    ],
  },
];

export default function Services() {
  return (
    <>
    <section
      id="services"
      className="lg:sticky lg:-top-400 md:sticky md:top-0 z-2 py-16 bg-gradient-to-b from-white via-slate-50 to-white dark:from-black dark:via-black dark:to-black sm:py-20 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}

        <div className="text-center mb-12 sm:mb-16 md:mb-24">

          <p className="text-indigo-600 uppercase tracking-[5px] font-semibold text-sm sm:text-base dark:text-indigo-400">
            SERVICES
          </p>

          <h2 className="text-3xl font-bold mt-4 text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
            Crafting Digital Experiences
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto mt-4 leading-7 text-sm dark:text-slate-300 sm:mt-6 sm:text-base md:leading-8">
            We combine creativity, technology and strategy to build products
            that help businesses grow and stand out in the digital world.
          </p>

        </div>

        <div className="space-y-12 sm:space-y-16 md:space-y-24">

          {services.map((service, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className={`grid gap-6 items-center lg:grid-cols-2 lg:gap-16 ${
                index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >

              {/* Service Card */}

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className="relative h-[280px] overflow-hidden rounded-3xl shadow-xl group sm:h-[340px] lg:h-[420px]"
                style={{
                  backgroundImage: `url(${service.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >

                {/* Overlay */}

                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/45 transition duration-500"></div>

                {/* Content */}

                <div className="relative z-10 flex h-full flex-col justify-end p-6 text-white sm:p-8 lg:p-10">

                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md sm:mb-6 sm:h-16 sm:w-16">

                    {service.icon}

                  </div>

                  <h3 className="text-2xl font-bold text-white sm:text-3xl">

                    {service.title}

                  </h3>

                  <button className="mt-5 w-fit rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-indigo-600 hover:text-white sm:mt-6 sm:px-6 sm:py-3">

                    Learn More →

                  </button>

                </div>

              </motion.div>

              {/* Description */}

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 60 : -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.08 + 0.08 }}
              >

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl lg:text-4xl">

                  {service.title}

                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-slate-300 sm:mt-6 sm:text-base lg:leading-8">

                  {service.desc}

                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 sm:mt-8">

                  {service.features.map((item, i) => (

                    <div
                      key={i}
                      className="rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      ✓ {item}
                    </div>

                  ))}

                </div>

              </motion.div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
    </>
  );
}