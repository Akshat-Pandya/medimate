import React, { useState, useEffect, useRef } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, User, ActivitySquare, Info, ShieldCheck,
  CalendarClock, ClipboardCheck, FileBarChart2, Siren, Bot, Settings
} from "lucide-react";

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sliderOpen, setSliderOpen] = useState(false);
  const dropdownRef = useRef();
  const navigate = useNavigate();

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="fixed w-full z-20 text-white bg-backgroundColor shadow-lg font-nunito">
      <div className="flex justify-between items-center p-5 md:px-10">
        {isLoggedIn && (
          <AiOutlineMenu
            size={28}
            className="cursor-pointer"
            onClick={() => setSliderOpen(true)}
          />
        )}

        <div className="text-center flex-1">
          <h1 className="text-2xl font-semibold">WellnessVista.</h1>
          <p className="text-sm italic">"Your Medical Companion"</p>
        </div>

        <div className="relative" ref={dropdownRef}>
          <FaUserCircle
            size={32}
            className="cursor-pointer hover:text-hoverColor"
            onClick={toggleDropdown}
          />

          {!isLoggedIn && dropdownOpen && (
            <div className="absolute top-10 right-0 bg-white text-black rounded shadow-lg w-32 py-2 z-50">
              <button
                onClick={() => {
                  navigate("/login");
                  setDropdownOpen(false);
                }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Login
              </button>
              <button
                onClick={() => {
                  navigate("/signup");
                  setDropdownOpen(false);
                }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Signup
              </button>
            </div>
          )}

          {isLoggedIn && dropdownOpen && (
            <div className="absolute top-10 right-0 bg-white text-black rounded shadow-lg w-32 py-2 z-50">
              <button
                onClick={() => {
                  setIsLoggedIn(false);
                  setDropdownOpen(false);
                  setSliderOpen(false);
                  navigate("/");
                }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {isLoggedIn && (
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-white text-black shadow-lg transform ${
            sliderOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 z-40`}
        >
          <div className="flex justify-end p-4">
            <AiOutlineClose
              size={24}
              className="cursor-pointer"
              onClick={() => setSliderOpen(false)}
            />
          </div>

          <nav className="flex flex-col space-y-3 p-4 text-base font-medium">
          <button onClick={() => { navigate("/profile"); setSliderOpen(false); }} className="hover:text-hoverColor text-left flex justify-between items-center">
            Profile Setup <User size={22} color="#37af9a" />
          </button>
          <button onClick={() => { navigate("/predict"); setSliderOpen(false); }} className="hover:text-hoverColor text-left flex justify-between items-center">
            Disease Prediction <ActivitySquare size={22} color="#37af9a" />
          </button>
          <button onClick={() => { navigate("/info"); setSliderOpen(false); }} className="hover:text-hoverColor text-left flex justify-between items-center">
            Disease Information <Info size={22} color="#37af9a" />
          </button>
          <button onClick={() => { navigate("/risk"); setSliderOpen(false); }} className="hover:text-hoverColor text-left flex justify-between items-center">
            Risk Assessment <ShieldCheck size={22} color="#37af9a" />
          </button>
          <button onClick={() => { navigate("/timeline"); setSliderOpen(false); }} className="hover:text-hoverColor text-left flex justify-between items-center">
            Symptom Timeline <CalendarClock size={22} color="#37af9a" />
          </button>
          <button onClick={() => { navigate("/planner"); setSliderOpen(false); }} className="hover:text-hoverColor text-left flex justify-between items-center">
            Preventive Planner <ClipboardCheck size={22} color="#37af9a" />
          </button>
          <button onClick={() => { navigate("/report"); setSliderOpen(false); }} className="hover:text-hoverColor text-left flex justify-between items-center">
            Report Analyzer <FileBarChart2 size={22} color="#37af9a" />
          </button>
          <button onClick={() => { navigate("/emergency"); setSliderOpen(false); }} className="hover:text-hoverColor text-left flex justify-between items-center">
            Emergency Guide <Siren size={22} color="#37af9a" />
          </button>
          <button onClick={() => { navigate("/chatbot"); setSliderOpen(false); }} className="hover:text-hoverColor text-left flex justify-between items-center">
            HealthBot <Bot size={22} color="#37af9a" />
          </button>
          
        </nav>
        </div>
      )}
    </div>
  );
};

export default Navbar;
