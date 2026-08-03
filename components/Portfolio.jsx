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
      <section id="portfolio" className="bg-white py-16 dark:bg-black sm:py-20 lg:sticky lg:-top-40 md:sticky md:top-0 z-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        <div >
            <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Our Portfolio
          </h2>

          <p className="mt-3 text-center text-sm text-gray-600 dark:text-slate-300 sm:text-base">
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
                className="overflow-hidden rounded-xl bg-slate-50 shadow-lg transition duration-300 hover:scale-105 dark:bg-slate-900"
              >
                <Image
                  src={project.img}
                  alt={project.title}
                  width={500}
                  height={300}
                  className="w-full h-60 object-cover"
                />

                <div className="p-5 flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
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