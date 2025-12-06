import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import coach from "../assets/coach-1.jpg";
import coach2 from "../assets/coach-4.jpg";
import coach3 from "../assets/coach-3.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const Our_Team = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: false }}
      transition={{ staggerChildren: 0.25 }}
      className="py-16 bg-gray-100 text-center px-4"
    >
      <motion.h1
        variants={fadeUp}
        className="text-3xl md:text-5xl font-bold mb-6"
      >
        OUR BEST TRAINERS
      </motion.h1>

      <motion.p
        variants={fadeUp}
        className="max-w-3xl mx-auto mb-12 text-gray-700"
      >
        At our gym, we believe that achieving your fitness goals starts with
        guidance from the right experts. Our team of professional trainers is
        highly certified, experienced, and passionate about helping you succeed.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <motion.div
          variants={fadeUp}
          className="bg-red-500 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition duration-300"
        >
          <img
            src={coach}
            alt="John Doe"
            className="w-full h-72 object-cover"
          />
          <h2 className="text-xl font-semibold mt-4 mb-4">John Doe</h2>
        </motion.div>
        <motion.div
          variants={fadeUp}
          className="bg-red-500 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition duration-300"
        >
          <img
            src={coach2}
            alt="Kenneth Richardson"
            className="w-full h-72 object-cover object-[center_20%]"
          />
          <h2 className="text-xl font-semibold mt-4 mb-4">
            Kenneth Richardson
          </h2>
        </motion.div>
        <motion.div
          variants={fadeUp}
          className="bg-red-500 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition duration-300"
        >
          <img
            src={coach3}
            alt="Virgil Cook"
            className="w-full h-72 object-cover"
          />
          <h2 className="text-xl font-semibold mt-4 mb-4">Virgil Cook</h2>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Our_Team;
