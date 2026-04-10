import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo/logo.jpeg"; 


function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-gray-500 text-white sticky  top-0 z-50">
      <div className="relative flex items-center h-15 px-2 py-2 ">
        
        {/* Logo Left */}
        <div className="absolute left-6">
          <img
            src={logo}
            alt="Logo"
            className="w-10 h-10 rounded-full"
          />
        </div>

        {/* Center Links */}
        <div className="mx-auto flex gap-6 text-extra-light  mr-20 mt-3">
          <Link to="/" className={location.pathname === "/" ? "text-yellow-400 underline" : "hover:text-yellow-400"}>Home</Link>
          <Link to="/service" className={location.pathname === "/service" ? "text-yellow-400 underline" : "hover:text-yellow-400"}>Service</Link>
          <Link to="/events" className={location.pathname === "/events" ? "text-yellow-400 underline" : "hover:text-yellow-400"}>Events</Link>
          <Link to="/photo" className={location.pathname === "/photo" ? "text-yellow-400 underline" : "hover:text-yellow-400"}>Photo</Link>
          <Link to="/about" className={location.pathname === "/about" ? "text-yellow-400 underline" : "hover:text-yellow-400"}>About</Link>
          <Link to="/contact" className={location.pathname === "/contact" ? "text-yellow-400 underline" : "hover:text-yellow-400"}>Contact</Link>
          <Link to="/login" className={location.pathname === "/login" ? "underline bg-amber-200 rounded-lg text-black px-3 py-2 mb-3" : " bg-amber-300 px-2 py-2 rounded-lg text-black mb-2"}>Login</Link>
          
        </div>

      </div>
    </nav>
  );
}

export default Navbar;