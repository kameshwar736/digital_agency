"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  { img: "/port.png", title: "Portfolio Website", href: "https://my-portfolio-kameshwar.vercel.app/" },
  { img: "/ecom.png", title: "E-Commerce Website" },
  { img: "/restuarant.avif", title: "Restaurant Website" },
  { img: "/travel.avif", title: "Travel Landing Page" },
  { img: "/fin.webp", title: "Finance Dashboard" },
  { img: "/mob.webp", title: "Mobile App UI" },

];


const handleVisit = (e) => {
  if (e) {

  }
}

const Portfolio = () => {
  return (
    <>
      <section id="portfolio" className="py-20 bg-white sticky -top-35 z-5">
        <div className="max-w-7xl mx-auto px-10">

        <div >
            <h2 className="text-3xl font-bold text-center sm:text-4xl">
            Our Portfolio
          </h2>

          <p className="mt-3 text-center text-sm text-gray-600 sm:text-base">
            Some of our recent projects.
          </p>
        </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
              >
                <Image
                  src={project.img}
                  alt={project.title}
                  width={500}
                  height={300}
                  className="w-full h-60 object-cover"
                />

                <div className="p-5 flex justify-between items-center">
                  <h3 className="text-xl font-semibold">
                    {project.title}
                  </h3>
                  <a
                    href={project?.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-orange-500 text-white px-6 p-2 rounded-lg inline-block"
                  >
                    Visit
                  </a>

                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </>
  );
};

export default Portfolio;