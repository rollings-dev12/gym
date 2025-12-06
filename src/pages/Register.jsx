import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const Register = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    toast.success(`You are successfully registered for ${data.classType}!`);
    console.log(data);
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Register For Class
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            {...register("name", { required: true })}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            type="number"
            placeholder="Height (cm)"
            {...register("height", { required: true, min: 30 })}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            type="number"
            placeholder="Age"
            {...register("age", { required: true, min: 1 })}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            type="date"
            placeholder="Date of Birth"
            {...register("dob", { required: true })}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            type="text"
            placeholder="Country"
            {...register("country", { required: true })}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            type="text"
            placeholder="State"
            {...register("state", { required: true })}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <select
            {...register("classType", { required: true })}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          >
            <option value="">Select Gym Class</option>
            <option value="Personal Training">Personal Training</option>
            <option value="Yoga">Yoga</option>
            <option value="Crossfit">Crossfit</option>
            <option value="Zumba">Zumba</option>
            <option value="Pilates">Pilates</option>
          </select>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition duration-300"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
