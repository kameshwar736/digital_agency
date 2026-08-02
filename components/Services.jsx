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
    <section
      id="services"
      className="py-24 bg-gradient-to-b from-white via-slate-50 to-white sticky -top-400 z-2"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-24">

          <p className="text-indigo-600 uppercase tracking-[5px] font-semibold">
            SERVICES
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Crafting Digital Experiences
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto mt-6 leading-8">
            We combine creativity, technology and strategy to build products
            that help businesses grow and stand out in the digital world.
          </p>

        </div>

        <div className="space-y-24">

          {services.map((service, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className={`grid lg:grid-cols-2 gap-16 items-center ${
                index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >

              {/* Service Card */}

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className="relative h-[420px] rounded-3xl overflow-hidden shadow-xl group"
                style={{
                  backgroundImage: `url(${service.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >

                {/* Overlay */}

                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/45 transition duration-500"></div>

                {/* Content */}

                <div className="relative z-10 h-full flex flex-col justify-end p-10 text-white">

                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6">

                    {service.icon}

                  </div>

                  <h3 className="text-3xl font-bold">

                    {service.title}

                  </h3>

                  <button className="mt-6 w-fit bg-white text-black px-6 py-3 rounded-full hover:bg-indigo-600 hover:text-white transition">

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

                <h3 className="text-4xl font-bold">

                  {service.title}

                </h3>

                <p className="mt-6 text-gray-600 leading-8">

                  {service.desc}

                </p>

                <div className="grid grid-cols-2 gap-4 mt-8">

                  {service.features.map((item, i) => (

                    <div
                      key={i}
                      className="bg-white border border-gray-200 rounded-xl px-5 py-4 shadow-sm hover:shadow-md transition"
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
  );
}