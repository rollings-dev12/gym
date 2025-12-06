import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import coach1 from "../assets/coach-1.jpg";
import coach2 from "../assets/coach-4.jpg";
import coach3 from "../assets/coach-3.jpg";
import classesimge from "../assets/classes.jpg";
import classesimge1 from "../assets/classes1.jpg";
import classesimge2 from "../assets/classes2.jpg";
import classesimge3 from "../assets/classes3.jpg";

const coaches = [
  {
    name: "John Doe",
    image: coach1,
    description:
      "John Doe is an expert in strength training and endurance. His sessions are highly motivational and designed to help you achieve maximum results safely and effectively.",
    socials: ["facebook", "instagram", "twitter"],
  },
  {
    name: "Kenneth Richardson",
    image: coach2,
    description:
      "Kenneth Richardson is highly skilled in functional training and cardio. She motivates clients with positive energy and tailors each workout to individual goals.",
    socials: ["instagram", "linkedin", "twitter"],
  },
  {
    name: "Virgil Cook",
    image: coach3,
    description:
      "Virgil Cook specializes in high-intensity training and body conditioning. His personalized approach ensures every session is productive and results-driven.",
    socials: ["facebook", "linkedin", "instagram"],
  },
];

const renderIcon = (platform) => {
  switch (platform) {
    case "facebook":
      return <FaFacebookF size={18} />;
    case "instagram":
      return <FaInstagram size={18} />;
    case "twitter":
      return <FaTwitter size={18} />;
    case "linkedin":
      return <FaLinkedinIn size={18} />;
    default:
      return null;
  }
};

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Coach = () => {
  return (
    <section className="px-5 py-14 max-w-6xl mx-auto">
      {/* HEADER & GENERAL DESCRIPTION */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={fadeInUp}
        className="text-center mb-12"
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          OUR BEST TRAINERS
        </h1>
        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Our coaches are more than trainers — they are dedicated partners in
          your fitness journey. With years of experience, expert knowledge, and
          a passion for helping others grow, they guide you with personalized
          support every step of the way.
        </p>
      </motion.div>

      {/* COACH CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {coaches.map((coach, index) => (
          <motion.div
            key={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={fadeInUp}
            className="flex flex-col items-center"
          >
            <div className="bg-red-500 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 w-full">
              <img
                src={coach.image}
                alt={coach.name}
                className="w-full h-72 object-cover object-[center_20%]"
              />
              <h2 className="text-xl font-semibold mt-4 mb-4 text-center">
                {coach.name}
              </h2>
            </div>
            <p className="text-gray-700 mt-2 text-center max-w-xs">
              {coach.description}
            </p>
            <div className="flex gap-4 mt-3 text-red-600">
              {coach.socials.map((platform, i) => (
                <a
                  key={i}
                  href="#"
                  className="hover:text-red-800 transition-colors"
                >
                  {renderIcon(platform)}
                </a>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* CLASS IMAGES */}
      <div className="grid grid-cols-2 px-5 pb-14 max-w-6xl mx-auto gap-2 mt-8">
        {[classesimge1, classesimge2, classesimge3, classesimge].map(
          (img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="relative w-full h-full"
            >
              <img src={img} className="object-cover w-full h-full" />
              <div className="absolute inset-0 bg-black/70"></div>
            </motion.div>
          )
        )}
      </div>
    </section>
  );
};

export default Coach;
