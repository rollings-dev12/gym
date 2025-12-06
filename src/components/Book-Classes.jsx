import React from "react";
import womanimage from "../assets/woman.jpg";
import manimage from "../assets/man.jpg";
import back from "../assets/backs.jpg";
import OtherClasses from "./Other-Classes";

const BookClasses = () => {
  return (
    <div className="w-full">
      <section className="flex flex-col md:flex-row w-full">
        {/* PERSONAL TRAINING */}
        <div
          className="relative h-[400px] flex-1 bg-cover bg-center group cursor-pointer"
          style={{ backgroundImage: `url(${womanimage})` }}
        >
          <div className="absolute inset-0 bg-black/50 transition duration-300 group-hover:bg-black/60"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-5 text-center transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <h1 className="text-2xl md:text-3xl font-bold mb-3">
              PERSONAL TRAINING
            </h1>
            <p className="text-sm md:text-base leading-relaxed max-w-[350px]">
              Get one-on-one coaching designed just for you. Our certified
              trainers create personalized plans to help you build strength,
              burn fat.
            </p>
            <button className="bg-red-600 hover:bg-red-700 py-3 px-12 rounded-lg font-semibold shadow-lg transform hover:scale-105 transition duration-300 ease-in-out mt-4">
              Book Now
            </button>
          </div>
        </div>

        {/* BASIC CROSSFIT */}
        <div
          className="relative h-[400px] flex-1 bg-cover bg-center group cursor-pointer"
          style={{ backgroundImage: `url(${manimage})` }}
        >
          <div className="absolute inset-0 bg-black/50 transition duration-300 group-hover:bg-black/60"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-5 text-center transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <h1 className="text-2xl md:text-3xl font-bold mb-3">
              BASIC CROSSFIT
            </h1>
            <p className="text-sm md:text-base leading-relaxed max-w-[350px]">
              Our Basic CrossFit classes introduce you to high-intensity
              functional training in a safe, structured environment. Perfect for
              beginners.
            </p>
            <button className="bg-red-600 hover:bg-red-700 py-3 px-12 rounded-lg font-semibold shadow-lg transform hover:scale-105 transition duration-300 ease-in-out mt-4">
              Book Now
            </button>
          </div>
        </div>

        {/* OLYMPIC POWERLIFT */}
        <div
          className="relative h-[400px] flex-1 bg-cover bg-center group cursor-pointer"
          style={{ backgroundImage: `url(${back})` }}
        >
          <div className="absolute inset-0 bg-black/50 transition duration-300 group-hover:bg-black/60"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-5 text-center transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <h1 className="text-2xl md:text-3xl font-bold mb-3">
              OLYMPIC POWERLIFT
            </h1>
            <p className="text-sm md:text-base leading-relaxed max-w-[350px]">
              Our Olympic Powerlifting program focuses on mastering the squat,
              bench press, and deadlift with proper technique and strength.
            </p>
            <button className="bg-red-600 hover:bg-red-700 py-3 px-12 rounded-lg font-semibold shadow-lg transform hover:scale-105 transition duration-300 ease-in-out mt-4">
              Book Now
            </button>
          </div>
        </div>
      </section>

      <div>
        <OtherClasses />
      </div>
    </div>
  );
};

export default BookClasses;
