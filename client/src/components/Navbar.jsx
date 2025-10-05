import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { CodeIcon } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import {assets }from "../assets/assets"; // Assuming you have an assets file for images
import toast from "react-hot-toast";
const Navbar = () => {
  const {axios,setuser,navigate, user,userType,setShowUserLogin } = useAppContext();
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/" },
    { name: "Contact", path: "/contact" },
    { name: "About", path: "/about" },
  ];

  const ref = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Track scroll position to show/hide navbar
  const [prevScrollPos, setPrevScrollPos] = useState(window.pageYOffset);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;

      // Show navbar if scrolling up, hide if scrolling down
      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);

      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  return (
    <>
      <nav
        ref={ref}
        className={`fixed top-0 left-0 bg-black w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 py-4 md:py-6 z-50 transition-transform duration-300 ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold text-2xl mr-6 font-mono hover:opacity-80 transition-opacity"
        >
          <CodeIcon className="size-8 text-emerald-500" />
          <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
            CodeSync
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4 lg:gap-8 text-white">
          {navLinks.map((link, i) => (
            <a key={i} href={link.path} className="group flex flex-col gap-0.5">
              {link.name}
              <div className="bg-white h-0.5 w-0 group-hover:w-full transition-all duration-300" />
            </a>
          ))}

          {userType === "Interviewer" && (
            <button className="border px-4 py-1 text-sm font-light rounded-full cursor-pointer bg-emerald-700 text-white transition-all">
              DashBoard
            </button>
          )}
        </div>

        {/* Desktop Right */}
        {user === null ? (
  <div className="hidden md:flex items-center gap-4">
    <button
      onClick={() => setShowUserLogin(true)}
      className="px-8 py-2.5 rounded-full ml-4 bg-emerald-500 text-black transition-all duration-500"
    >
      Login
    </button>
  </div>
) : (
  <div className="relative group z-50 hidden md:block">
    <img src={assets.profile_icon} className="w-10" alt=" " />
    <ul className="hidden group-hover:block absolute top-10 right-0 bg-white shadow-md border-gray-200 rounded-md py-2.5 w-30 flex-col text-sm text-gray-700">
      <li
        onClick={async ()  => {
          
          const {data} = await axios.post('/api/user/logout');
          if(data.success){
            toast.success("Logout successful");
            setuser(null);
          navigate('/');
          }
          console.log(data.success);
        }}
        className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer"
      >
        Logout
      </li>
    </ul>
  </div>
)}


        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          <svg
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="h-6 w-6 cursor-pointer invert"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            className="absolute top-4 right-4"
            onClick={() => setIsMenuOpen(false)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {navLinks.map((link, i) => (
            <a key={i} href={link.path} onClick={() => setIsMenuOpen(false)}>
              {link.name}
            </a>
          ))}

          <button className="border px-4 py-1 text-sm font-light rounded-full cursor-pointer transition-all">
            New Launch
          </button>

          {
            user===null?(<button onClick={()=>{setShowUserLogin(true)}} className="bg-black text-white px-8 py-2.5 rounded-full transition-all duration-500">
            Login
          </button>):(<button onClick={()=>{ setuser(null);
                    navigate('/'); }} className="bg-black text-white px-8 py-2.5 rounded-full transition-all duration-500">Logout</button>) 
                    
          }
        </div>
      </nav>
    </>
  );
};

export default Navbar;
