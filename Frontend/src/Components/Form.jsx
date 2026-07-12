import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import { NavLink } from "react-router-dom";
const Form = ({ setIsLogin, setIsAuthenticated }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  async function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }
    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });
      const data = await response.json();

      if (data.success) {
        setIsAuthenticated(true);
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Could not login");
    }
  }

  return (
    <form
      onSubmit={handleLogin}
      className="
        bg-[#1E293B]
        w-[420px]
        p-8
        rounded-3xl
        shadow-[0_10px_30px_rgba(0,0,0,0.35)]
        border border-slate-700
      "
    >
      <h1
        className="
          text-4xl
          font-bold
          text-center
          text-white
          mb-10
          tracking-wider
        "
      >
        SIGN IN
      </h1>

      {/* Email */}
      <div className="mb-8">
        <label
          className="
            block
            text-slate-300
            text-lg
            font-semibold
            mb-3
          "
        >
          Email
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="personx@example.com"
          className="
            w-full
            px-4
            py-3
            rounded-xl
            bg-[#0F172A]
            border
            border-slate-600
            text-white
            placeholder:text-slate-400
            outline-none
            focus:border-[#3B82F6]
            focus:ring-2
            focus:ring-[#3B82F6]/30
            transition-all
            duration-300
          "
        />
      </div>

      {/* Password */}
      <div className="mb-8">
        <label
          className="
      block
      text-slate-300
      text-lg
      font-semibold
      mb-3
    "
        >
          Password
        </label>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Password"
            className="
        w-full
        px-4
        py-3
        rounded-xl
        bg-[#0F172A]
        border
        border-slate-600
        text-white
        placeholder:text-slate-400
        outline-none
        focus:border-[#3B82F6]
        focus:ring-2
        focus:ring-[#3B82F6]/30
        transition-all
        duration-300
      "
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="
        absolute
        right-4
        top-1/2
        -translate-y-1/2
        text-slate-400
        hover:text-white
        hover: cursor-pointer
        transition
      "
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="
          w-full
          bg-[#3B82F6]
          text-white
          py-3
          rounded-xl
          font-bold
          text-lg
          hover:bg-[#2563EB]
          hover:scale-[1.02]
          transition-all
          duration-300
        "
      >
        Login
      </button>

      {/* Footer */}
      <p className="text-slate-400 text-center mt-6">
        Don&apos;t have an account?
        <span
          className="text-[#3B82F6] cursor-pointer ml-2 hover:text-[#60A5FA]"
          onClick={() => setIsLogin(true)}
        >
          Sign Up
        </span>
      </p>
    </form>
  );
};

export default Form;
