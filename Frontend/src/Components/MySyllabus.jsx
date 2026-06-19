import { FaSearch } from "react-icons/fa";
import MySyllabusBody from "./MySyllabusBody";
import { useState } from "react";
import AddSyllabus from "./AddSyllabus";
const MySyllabus = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="h-full bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E293B] px-6 py-10">
      <div className="flex justify-center">
        <div
          className="
            flex
            items-center
            w-full
            max-w-2xl
            bg-[#1E293B]
            border
            border-slate-700
            rounded-2xl
            px-5
            py-4
            shadow-[0_10px_25px_rgba(0,0,0,0.25)]
            transition-all
            duration-300
            focus-within:border-[#3B82F6]
            focus-within:ring-2
            focus-within:ring-[#3B82F6]/20
          "
        >
          <FaSearch className="text-slate-400 text-lg mr-4" />

          <input
            type="text"
            placeholder="Search today's topic..."
            className="
              w-full
              bg-transparent
              outline-none
              text-white
              placeholder:text-slate-400
              text-lg
              
            "
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="px-10 py-5">
          <button
            className=" text-white font-bold p-2 bg-[#1E293B] rounded-2xl  hover:border-blue-500 hover:scale-105 transition-all duration-300 hover:cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            {" "}
            ADD +{" "}
          </button>
          <AddSyllabus isOpen={isOpen} setIsOpen={setIsOpen} />
        </div>
      </div>
      <div className="py-10">
        <MySyllabusBody searchTerm={searchTerm} />
      </div>
    </div>
  );
};

export default MySyllabus;
