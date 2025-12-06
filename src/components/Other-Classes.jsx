import React from "react";
import { Dumbbell, Heart, Zap, User } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const OtherClasses = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };
  return (
    <motion.section
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.3 }}
      className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
    >
      <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
        <Dumbbell className="w-12 h-12 text-red-600 mb-4" />
        <h3 className="text-lg font-bold mb-2">FUNCTIONAL TRAINING</h3>
        <p className="text-gray-600 text-sm">
          Get one-on-one coaching designed just for you. Our certified trainers
          create personalized plans to help you build strength, burn fat.
        </p>
      </div>

      <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
        <Dumbbell className="w-12 h-12 text-red-600 mb-4" />
        <h3 className="text-lg font-bold mb-2">BECOME STRONGER</h3>
        <p className="text-gray-600 text-sm">
          Get one-on-one coaching designed just for you. Our certified trainers
          create personalized plans to help you build strength, burn fat.
        </p>
      </div>

      <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
        <Heart className="w-12 h-12 text-red-600 mb-4" />
        <h3 className="text-lg font-bold mb-2">CARDIO TRAINING</h3>
        <p className="text-gray-600 text-sm">
          Get one-on-one coaching designed just for you. Our certified trainers
          create personalized plans to help you build strength, burn fat.
        </p>
      </div>

      <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
        <Zap className="w-12 h-12 text-red-600 mb-4" />
        <h3 className="text-lg font-bold mb-2">PERSONAL TRAINING</h3>
        <p className="text-gray-600 text-sm">
          Get one-on-one coaching designed just for you. Our certified trainers
          create personalized plans to help you build strength, burn fat.
        </p>
      </div>

      <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
        <Zap className="w-12 h-12 text-red-600 mb-4" />
        <h3 className="text-lg font-bold mb-2">SPORTS NUTRITIONIST</h3>
        <p className="text-gray-600 text-sm">
          Get one-on-one coaching designed just for you. Our certified trainers
          create personalized plans to help you build strength, burn fat.
        </p>
      </div>

      <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
        <User className="w-12 h-12 text-red-600 mb-4" />
        <h3 className="text-lg font-bold mb-2">AESTHETICS OF THE BODY</h3>
        <p className="text-gray-600 text-sm">
          Get one-on-one coaching designed just for you. Our certified trainers
          create personalized plans to help you build strength, burn fat.
        </p>
      </div>
    </motion.section>
  );
};

export default OtherClasses;
