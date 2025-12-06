import React from "react";
import classesimge from "../assets/classes.jpg";
import classesimge1 from "../assets/classes1.jpg";
import classesimge2 from "../assets/classes2.jpg";
import classesimge3 from "../assets/classes3.jpg";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Classes_page = () => {
  return (
    <section className="w-full">
      <div
        className="relative h-[350px] bg-black flex items-center justify-start"
        style={{
          backgroundImage: "url('/back-44.jpg')",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <h1 className="relative text-5xl md:text-6xl font-bold text-white ml-10">
          Our Classes
        </h1>
      </div>

      <div className="max-w-5xl mx-auto px-5 py-14">
        <h1 className="text-3xl font-bold mb-4">GROUP FITNESS CLASSES</h1>
        <h2 className="text-xl font-semibold mb-6">Professional Training</h2>

        <p className="text-gray-700 leading-relaxed mb-10">
          Led by awe-inspiring instructors who are certified masters of their
          crafts, World Gym group fitness classes are designed for maximum
          results – and maximum fun! Looking for new ways to stay fit? We’ve got
          you covered with all your favorites, including Cycling, Zumba®, HIIT,
          Yoga, Les Mills™ and more! Whether you’re just starting out on your
          fitness journey or you're already an enthusiast, our classes make it
          easy to stay consistent and reach your goals, all while being part of
          a supportive community.
        </p>

        <div>
          <motion.img
            src={classesimge2}
            alt=""
            className="rounded-xl shadow-lg w-full object-cover"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        </div>
      </div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.3 }}
        transition={{ staggerChildren: 0.2 }}
        className="grid grid-cols-2 px-5 pb-14 max-w-6xl mx-auto gap-2"
      >
        <motion.img
          src={classesimge1}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="object-cover"
        />
        <motion.img
          src={classesimge2}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="object-cover"
        />
        <motion.img
          src={classesimge3}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="object-cover"
        />
        <motion.img
          src={classesimge}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="object-cover"
        />
      </motion.div>
    </section>
  );
};

export default Classes_page;
