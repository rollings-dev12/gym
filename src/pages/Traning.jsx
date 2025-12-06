import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import coach1 from "../assets/coach-1.jpg";
import coach2 from "../assets/coach-2.jpg";
import coach4 from "../assets/coach-4.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Traning = () => {
  return (
    <section className="w-full font-sans">
      {/* TOP BANNER */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="relative h-80 flex items-center justify-start text-white px-6 md:px-16"
        style={{
          backgroundImage: "url('/back-44.jpg')",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <h1 className="relative z-10 text-3xl md:text-4xl font-extrabold tracking-wide">
          TRAINING SERVICES
        </h1>
      </motion.div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Train With a Purpose
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            Setting fitness goals is easy—following through is the real
            challenge. Whether you're trying to lose weight, build muscle, or
            improve overall performance, staying motivated and consistent is
            essential.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            We believe in purposeful training. Real results require commitment,
            structure, and a personalized plan — and that's exactly what we
            provide.
          </p>

          <p className="text-lg font-semibold mb-2">
            Our training services include:
          </p>

          <ul className="list-disc pl-6 text-gray-800 space-y-2 mb-6">
            <li>Personal Training</li>
            <li>Group Training</li>
          </ul>

          <p className="text-gray-700 leading-relaxed">
            Your journey begins with a full Personal Health Plan, assessing body
            composition, mobility, strength, endurance, and nutrition habits.
          </p>
        </motion.div>

        {/* IMAGES */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          <img
            src={coach1}
            alt="Personal Trainer"
            className="rounded-xl shadow-lg object-cover h-72 w-full"
          />
          <img
            src={coach4}
            alt="Training Session"
            className="rounded-xl shadow-lg object-cover object-[center_20%] h-screen w-full"
          />
        </motion.div>
      </div>

      {/* RED INFO BOX */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="bg-red-800 text-white px-6 py-6 md:px-16 md:py-8 max-w-4xl mx-auto rounded-lg my-10"
      >
        <h1 className="text-lg md:text-xl font-semibold">
          Ready to achieve legendary results? Contact your local World Gym to
          get started with a personal trainer.
        </h1>
      </motion.div>

      {/* BENEFITS SECTION */}
      <div className="max-w-6xl mx-auto px-6 md:px-16 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 place-content-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold mb-4">
            Benefits of Working with Our Trainers
          </h1>

          <p className="text-gray-700 leading-relaxed mb-6">
            Working out is more than just showing up. Knowing where to start,
            what to do, and what works best for your goals is crucial.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            Our fitness training services can help you:
          </h3>

          <ul className="list-disc pl-6 text-gray-800 space-y-2">
            <li>Lose fat</li>
            <li>Tone your body</li>
            <li>Get leaner</li>
            <li>Increase strength</li>
            <li>Improve overall health & fitness</li>
            <li>Compete in bodybuilding</li>
            <li>Live your best life</li>
          </ul>

          <p className="text-gray-700 leading-relaxed mt-6">
            Many people spend hours in the gym but see little results—because
            they're not training effectively.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={coach2}
            alt="Training Benefits"
            className="rounded-xl shadow-lg object-cover h-screen w-full"
          />
        </motion.div>
      </div>

      {/* RED INFO BOX 2 */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="bg-red-800 text-white px-6 py-6 md:px-16 md:py-8 max-w-4xl mx-auto rounded-lg my-10"
      >
        <h1 className="text-lg md:text-xl font-semibold">
          Ready to achieve legendary results? Contact your local World Gym to
          get started with a personal trainer.
        </h1>
      </motion.div>
    </section>
  );
};

export default Traning;
