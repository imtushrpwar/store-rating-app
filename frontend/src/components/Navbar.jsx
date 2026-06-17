import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaKey,
  FaSignOutAlt,
} from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();

  const role =
    localStorage.getItem("role");

  const name =
    localStorage.getItem("name");

  const email =
    localStorage.getItem("email");

  const [open, setOpen] =
    useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="bg-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-white tracking-wide">
          Store Rating App
        </h1>

        {/* Right Section */}
        <div className="flex items-center gap-4">

          {/* Role Badge */}
          <div className="hidden sm:flex items-center bg-slate-700 px-4 py-2 rounded-full">
            <span className="text-gray-300 text-sm">
              Role:
            </span>

            <span className="ml-2 text-white font-semibold">
              {role}
            </span>
          </div>

          {/* Profile Dropdown */}
          <div className="relative">

            <button
              onClick={() =>
                setOpen(!open)
              }
              className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg transition"
            >
              <FaUserCircle size={20} />
              <span>Profile</span>
            </button>

            {open && (
              <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl overflow-hidden z-50">

                <div className="px-4 py-4 border-b bg-slate-50">

                  <div className="flex items-center gap-3">

                    <FaUserCircle
                      size={40}
                      className="text-slate-600"
                    />

                    <div>

                      <p className="font-semibold text-slate-800">
                        {name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {email}
                      </p>

                      <span className="inline-block mt-1 text-xs bg-slate-200 text-slate-700 px-2 py-1 rounded-full">
                        {role}
                      </span>

                    </div>

                  </div>

                </div>

                <button
                  onClick={() => {
                    setOpen(false);
                    navigate(
                      "/change-password"
                    );
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-100 transition"
                >
                  <FaKey />
                  Change Password
                </button>

                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 transition"
                >
                  <FaSignOutAlt />
                  Logout
                </button>

              </div>
            )}

          </div>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;