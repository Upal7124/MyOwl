import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
const SignUp = ({ setIsLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmpassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
    }
    setError("");
    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      const data = await response.json();
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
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
        SIGN UP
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
          name="email"
          onChange={handleChange}
          type="email"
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
            name="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              handleChange(e);
            }}
            type={showPassword ? "text" : "password"}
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
          Confirm Password
        </label>

        <div className="relative">
          <input
            name="confirmpassword"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              handleChange(e);
            }}
            type={showConfirmPassword ? "text" : "password"}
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
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        {confirmPassword && password !== confirmPassword && (
          <p className="text-orange-700">*Passwords do not match</p>
        )}
      </div>

      {/* Button */}
      <button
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
        Register
      </button>

      {/* Footer */}
      <p className="text-slate-400 text-center mt-6">
        Already have an account?
        <span
          className="text-[#3B82F6] cursor-pointer ml-2 hover:text-[#60A5FA]"
          onClick={() => setIsLogin(false)}
        >
          Sign Up
        </span>
      </p>
    </form>
  );
};

export default SignUp;
