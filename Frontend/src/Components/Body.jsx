import { IoMdContact } from "react-icons/io";
import Form from "./Form";
import { useState } from "react";
import SignUp from "./SignUp";
import Timer from "./Timer";

const Body = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  return (
    <div
      className="
      relative
      h-screen
      overflow-hidden
      bg-gradient-to-br
      from-[#0F172A]
      via-[#111827]
      to-[#1E293B]
      flex
      flex-col
      lg:flex-row
      items-center
      justify-between
      px-6
      sm:px-10
      md:px-16
      lg:px-24
      py-4
    "
    >
      {/* Soft Professional Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 opacity-10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 opacity-10 rounded-full blur-3xl"></div>

      <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-slate-500 opacity-5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

      {/* Left Side */}
      <div
        className="
        relative
        z-10
        flex
        flex-col
        items-center
        lg:items-start
        mb-16
        lg:mb-0
      "
      >
        <div
          className="
          rounded-full
          p-4
          bg-[#1E293B]
          shadow-[0_10px_30px_rgba(0,0,0,0.35)]
        "
        >
          <IoMdContact
            className="
            text-[#3B82F6]
            size-20
            sm:size-36
            md:size-48
            lg:size-56
          "
          />
        </div>

        <h1
          className="
          mt-8
          text-white
          font-extrabold
          text-5xl
          sm:text-6xl
          md:text-7xl
          tracking-[8px]
        "
        >
          MY OWL
        </h1>

        <p
          className="
          mt-4
          text-slate-300
          text-lg
          sm:text-xl
          tracking-wide
        "
        >
          Learn Smart • Stay Sharp
        </p>
      </div>

      {/* Right Side */}
      <div
        className="
        relative
        z-10
        backdrop-blur-md
        bg-[#1E293B]/80
        border
        border-slate-700
        rounded-3xl
        p-2
        shadow-[0_10px_30px_rgba(0,0,0,0.35)]
        transition-all
        duration-500
      "
      >
        {isAuthenticated ? (
          <Timer />
        ) : isLogin ? (
          <SignUp setIsLogin={setIsLogin} />
        ) : (
          <Form
            setIsLogin={setIsLogin}
            setIsAuthenticated={setIsAuthenticated}
          />
        )}
      </div>
    </div>
  );
};

export default Body;
