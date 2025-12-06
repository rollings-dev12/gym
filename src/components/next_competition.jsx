import React from "react";
import next from "../assets/next-3.jpg";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const NextCompetition = () => {
  return (
    <div className="relative h-screen">
      <div
        className="absolute inset-0 bg-cover bg-position-[center_top_20%]"
        style={{ backgroundImage: `url(${next})` }}
      ></div>

      <div className="absolute inset-0 bg-black/70"></div>

      {/* Text content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4"
      >
        <h1 className="text-3xl md:text-5xl font-bold mb-8">
          JOIN OUR NEXT COMPETITION
        </h1>

        {/* Countdown */}
        <div className="flex gap-2 md:gap-6 mb-10">
          <div className="flex flex-col items-center border border-red-600 p-4">
            <p className="text-4xl font-bold">00</p>
            <span className="text-sm">Days</span>
          </div>
          <div className="flex flex-col items-center border border-red-600 p-4">
            <p className="text-4xl font-bold">00</p>
            <span className="text-sm">Hours</span>
          </div>
          <div className="flex flex-col items-center border border-red-600 p-4">
            <p className="text-4xl font-bold">00</p>
            <span className="text-sm">Minutes</span>
          </div>
          <div className="flex flex-col items-center border border-red-600 p-4">
            <p className="text-4xl font-bold">00</p>
            <span className="text-sm">Seconds</span>
          </div>
        </div>

        <Link
          to="/register"
          className=" bg-red-600 hover:bg-red-700  text-white py-3 px-12 rounded-lg font-semibold shadow-lg transition-transform transform hover:scale-105 inline-blocktext-center duration-300 ease-in-out"
        >
          Register Now
        </Link>
      </motion.div>
    </div>
  );
};

export default NextCompetition;
