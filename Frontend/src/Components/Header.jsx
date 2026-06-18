import logo from "/download (2).png";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <div className="flex items-center bg-[#0F172A] text-[#CBD5E1] border-b border-slate-800 shadow-lg">
        {/* Logo */}
        <div className="p-2 flex items-center">
          <img
            src={logo.default}
            alt=""
            className="h-14 w-14 rounded-md bg-white p-1 object-contain"
          />

          <NavLink to="/">
            <h2 className="text-white font-bold px-4">My Owl</h2>
          </NavLink>
        </div>

        {/* Middle Nav */}
        <div className="py-5 flex justify-center flex-1">
          <ul className="flex gap-2">
            <li>
              <NavLink
                to="/MySyllabus"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "text-[#3B82F6] font-semibold"
                      : "text-slate-300 hover:text-white"
                  }`
                }
              >
                My Syllabus
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/youtube"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "text-[#3B82F6] font-semibold"
                      : "text-slate-300 hover:text-white"
                  }`
                }
              >
                YouTube
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/notes"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "text-[#3B82F6] font-semibold"
                      : "text-slate-300 hover:text-white"
                  }`
                }
              >
                Notes
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/progress"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "text-[#3B82F6] font-semibold"
                      : "text-slate-300 hover:text-white"
                  }`
                }
              >
                My Progress
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/revision"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "text-[#3B82F6] font-semibold"
                      : "text-slate-300 hover:text-white"
                  }`
                }
              >
                Revision
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "text-[#3B82F6] font-semibold"
                      : "text-slate-300 hover:text-white"
                  }`
                }
              >
                About Us
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Right Side */}
        <div className="ml-auto py-5">
          <ul className="flex">
            <li className="px-4 hover:text-white cursor-pointer transition">
              Sign-IN
            </li>

            <li className="px-4 hover:text-white cursor-pointer transition">
              Log-IN
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
