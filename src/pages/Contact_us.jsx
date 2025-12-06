import React from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Contact_us = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        data,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          toast.error("Message sent successfully!", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "colored",
          });
          reset();
        },
        (error) => {
          console.log(error.text);
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "colored",
          });
        }
      );
  };

  return (
    <div className="max-w-6xl mx-auto px-5 py-14">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">
        Contact Us
      </h1>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Contact Form */}
        <div className="flex-1">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 bg-white p-6 rounded-lg shadow-lg"
          >
            <input
              type="text"
              placeholder="Your Name"
              {...register("name")}
              className="w-full p-3 border rounded"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              {...register("email")}
              className="w-full p-3 border rounded"
              required
            />
            <textarea
              placeholder="Your Message"
              {...register("message")}
              className="w-full p-3 border rounded"
              required
            ></textarea>
            <button
              type="submit"
              className="bg-red-600 text-white py-3 px-6 rounded hover:bg-red-700"
            >
              Send Message
            </button>
          </form>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 text-gray-700">
              <FaPhoneAlt className="text-red-600" />
              <span>+234 901 234 5678</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <FaEnvelope className="text-red-600" />
              <span>info@yourgym.com</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <FaMapMarkerAlt className="text-red-600" />
              <span>Victoria Island, Lagos, Nigeria</span>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="flex-1">
          <iframe
            title="Gym Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.777849912175!2d3.400273075347022!3d6.428055495299753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf3f12f3a1e91%3A0xd7b5ff2d33b11f7b!2sVictoria%20Island%2C%20Lagos%2C%20Nigeria!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
            width="100%"
            height="100%"
            className="rounded-lg min-h-[400px]"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact_us;
