"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Footer from "./Footer";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }

    setSuccess("Message sent successfully!");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <>
      <div className="md:sticky md:top-0 z-8">
        <section id="contact" className="bg-[#F8F9FB] py-16 dark:bg-black sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="text-center mb-16"
            >
              <p className="text-indigo-600 font-semibold uppercase tracking-widest dark:text-indigo-400">
                Contact
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
                Let's Build Something Amazing
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-500 dark:text-slate-300 sm:text-base">
                Have a project in mind? We'd love to hear your ideas and help turn them
                into reality.
              </p>
            </motion.div>

            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">

              {/* Left Side */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-800 dark:text-slate-100 sm:p-8 lg:p-10"
              >

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Get in Touch
                </h3>

                <p className="mt-4 leading-7 text-gray-500 dark:text-slate-300">
                  Feel free to contact us for projects, collaborations, or just to say
                  hello.
                </p>

                <div className="mt-10 space-y-8">

                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Email</h4>
                    <p className="text-gray-500 mt-1">
                      hello@wecreatorz.com
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>
                    <p className="text-gray-500 mt-1">
                      +91 98765 43210
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">Location</h4>
                    <p className="text-gray-500 mt-1">
                      Chennai, Tamil Nadu, India
                    </p>
                  </div>

                </div>

              </motion.div>

              {/* Right Side */}
              <motion.form
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                onSubmit={handleSubmit}
                className="space-y-6 rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-800 sm:p-8 lg:p-10"
              >

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-indigo-600 transition"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none focus:border-indigo-600 transition"
                />

                <textarea
                  rows={6}
                  name="message"
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-5 py-4 outline-none resize-none focus:border-indigo-600 transition"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-semibold transition"
                >
                  Send Message
                </button>

                {success && (
                  <p className="text-center text-green-600 font-medium">
                    {success}
                  </p>
                )}

              </motion.form>

            </div>

          </div>
        </section>
        <Footer />
      </div>

    </>
  );
};

export default Contact;