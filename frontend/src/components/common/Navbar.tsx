import { Link, useLocation } from "react-router";
import UserIcon from "../icons/UserIcon";
import BellIcon from "../icons/BellIcon";

export const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Dashboard" },
    { path: "/uploads", label: "Uploads" },
    { path: "/settings", label: "Settings" },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-black">
              TaskPulse
            </span>
          </div>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${location.pathname === link.path
                  ? "text-indigo-600"
                  : "text-slate-600 hover:text-indigo-600"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
              <BellIcon color="black" size={20} />
            </button>
            <div className="w-8 h-8 bg-red-300 rounded-full border border-slate-300 flex items-center justify-center">
              <UserIcon color="white" size={20} />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
