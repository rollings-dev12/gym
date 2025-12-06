import React from "react";
import Classes from "../components/Classes";
import AboutUs from "../components/About-us";
import BookClasses from "../components/Book-Classes";
import NextCompetition from "../components/next_competition";
import Our_Team from "../components/our_Team";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <section
        className="relative h-150 bg-black flex items-center justify-start overflow-hidden"
        style={{
          backgroundImage: "url('/back-44.jpg')",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative text-white w-full md:w-[60%] lg:w-[70%%] px-4 md:px-12 z-10"
        >
          <h1 className="text-4xl md:text-5xl lg:text-[60px] font-extrabold mb-6 leading-tight">
            THE BODY ACHIEVES WHAT THE MIND BELIEVES
          </h1>

          <p className="mb-8 text-lg text-gray-200">
            Push your limits and redefine what's possible. Join us today and
            start your journey to a stronger you.
          </p>

          <Link
            to="/register"
            className="bg-red-600 hover:bg-red-700 py-3 px-12 rounded-lg font-semibold shadow-lg transform hover:scale-105 transition duration-300 ease-in-out"
          >
            Try a free class
          </Link>
        </motion.div>
      </section>
      <Classes />
      <AboutUs />
      <BookClasses />
      <NextCompetition />
      <Our_Team />
    </div>
  );
};

export default Home;
