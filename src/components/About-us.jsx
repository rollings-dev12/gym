import React from "react";
import gymvideo from "../assets/about-video.mp4";
import { useScrollFadeIn } from "../hooks/useScrollFadeIn";

const Aboutus = () => {
  const textAnim = useScrollFadeIn();
  const videoAnim = useScrollFadeIn();

  return (
    <div className="container mx-auto my-10">
      <section className="flex flex-col items-center justify-center gap-6">
        <div
          className="text-center w-full md:w-2/3 lg:w-1/2 mx-auto"
          {...textAnim}
        >
          <h1 className="text-[40px] font-bold">ABOUT US</h1>
          <h3 className="text-2xl text-red-900">
            A place for your fitness goal
          </h3>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Our gym is more than a workout space — it’s a place to transform
            your mind and body. With dedicated coaches, personalized routines,
            and a positive atmosphere, we help you stay consistent, stay
            motivated, and become the strongest version of yourself.
          </p>
        </div>
        <video
          src={gymvideo}
          controls
          muted
          className="w-full md:w-2/3 h-[400px] md:h-[500px] lg:h-[400px]
          object-cover object-[center_15%] rounded-lg"
          {...videoAnim}
        ></video>
      </section>
    </div>
  );
};

export default Aboutus;
