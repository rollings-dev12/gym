import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import womanimage from "../assets/woman.jpg";
import manimage from "../assets/man.jpg";

const Classes = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <div className="w-full">
      <section className="flex flex-col md:flex-row w-full">
        {/* WOMAN CLASS */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
          className="relative h-[400px] flex-1 bg-cover bg-no-repeat bg-position-[center_top_23%]"
          style={{
            backgroundImage: `url(${womanimage})`,
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-5 text-center">
            <h1 className="text-2xl md:text-3xl font-bold mb-3">WOMAN CLASS</h1>
            <p className="text-sm md:text-base leading-relaxed max-w-[350px]">
              Our Women’s Fitness Class empowers women to build strength,
              improve flexibility, and enhance overall wellness. Enjoy guided
              workouts, supportive coaching, and a community that motivates you
              to become your strongest self. Perfect for beginners and experts.
            </p>
            <button className="bg-red-600 hover:bg-red-700 py-3 px-12 rounded-lg font-semibold shadow-lg transform hover:scale-105 transition duration-300 ease-in-out mt-4">
              View More
            </button>
          </div>
        </motion.div>

        {/* MEN CLASS */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
          className="relative h-[400px] flex-1 bg-cover bg-no-repeat bg-position-[center_top_23%]"
          style={{
            backgroundImage: `url(${manimage})`,
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-5 text-center">
            <h1 className="text-2xl md:text-3xl font-bold mb-3">MEN CLASS</h1>
            <p className="text-sm md:text-base leading-relaxed max-w-[350px]">
              Our Men’s Fitness Class is built to help you increase strength,
              build muscle, burn fat, and boost endurance. Experience
              high-intensity training, structured routines, and professional
              coaching designed to push you toward your peak performance.
            </p>
            <button className="bg-red-600 hover:bg-red-700 py-3 px-12 rounded-lg font-semibold shadow-lg transform hover:scale-105 transition duration-300 ease-in-out mt-4">
              View More
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Classes;
