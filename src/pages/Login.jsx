import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase-config";

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const { register, handleSubmit, reset } = useForm();

  // SIGN UP USER
  const sign_up = async (email, password) => {
    await createUserWithEmailAndPassword(auth, email, password);
    toast.success("Account created successfully!");
  };

  // LOGIN USER
  const login = async (email, password) => {
    await signInWithEmailAndPassword(auth, email, password);
    toast.success("Login successful!");
  };

  // HANDLE SUBMIT
  const onSubmit = async (data) => {
    const { name, email, password, confirmPassword } = data;

    try {
      if (!isLogin && password !== confirmPassword) {
        toast.error("Passwords do not match!");
        return;
      }

      if (isLogin) {
        await login(email, password);
      } else {
        await sign_up(email, password, name);
      }

      reset();
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
        {/* Tabs */}
        <div className="flex mb-6 justify-center gap-8">
          <button
            className={`font-semibold px-4 py-2 rounded-lg ${
              isLogin
                ? "bg-red-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            className={`font-semibold px-4 py-2 rounded-lg ${
              !isLogin
                ? "bg-red-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              {...register("name")}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            {...register("email", { required: true })}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              {...register("confirmPassword", { required: true })}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          )}

          {isLogin && (
            <div className="flex justify-between text-sm text-gray-500">
              <label>
                <input type="checkbox" className="mr-1" />
                Remember me
              </label>
              <a
                href="/forgot-password"
                className="text-red-600 hover:underline"
              >
                Forgot Password?
              </a>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition duration-300"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <div className="my-4 flex items-center justify-center text-gray-400">
          <span>or</span>
        </div>

        <div className="flex gap-4">
          <button className="flex-1 flex items-center justify-center gap-2 py-2 border rounded-lg hover:bg-gray-100">
            <FaGoogle className="text-red-500" /> Google
          </button>

          <button className="flex-1 flex items-center justify-center gap-2 py-2 border rounded-lg hover:bg-gray-100">
            <FaFacebookF className="text-blue-600" /> Facebook
          </button>
        </div>

        <p className="text-center text-gray-500 mt-6">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-red-600 font-semibold hover:underline"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
