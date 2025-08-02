import React, { useState } from "react";
import Button from "../layouts/Button";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// ✅ Import images from src/assets
import homeImg from "../assets/img/home.png";
import slide2Img from "../assets/img/blog1.jpg";
import slide3Img from "../assets/img/blog2.jpg";
import slide4Img from "../assets/img/blog3.jpg";

const HomeCarousel = () => {
  const slides = [
    {
      img: homeImg,
      title: "Empowering Health Choices for a Vibrant Life",
      desc: "Your trusted partner in achieving wellness and vitality through personalized health solutions.",
    },
    {
      img: slide2Img,
      title: "Your Health, Our Mission",
      desc: "We provide tailored health services that fit your lifestyle and needs.",
    },
    {
      img: slide3Img,
      title: "Innovative Healthcare Solutions",
      desc: "Modern technology and expert care for a healthier tomorrow.",
    },
    {
      img: slide4Img,
      title: "Compassionate Care for All",
      desc: "Making healthcare accessible, reliable, and compassionate.",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div
      className="relative min-h-screen flex flex-col justify-center lg:px-32 px-5 text-white bg-cover bg-no-repeat transition-all duration-500"
      style={{
        backgroundImage: `url(${slides[current].img})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Content */}
      <div className="relative z-10 w-full lg:w-4/5 space-y-5 mt-10">
        <h1 className="text-5xl font-bold leading-tight">
          {slides[current].title}
        </h1>
        <p>{slides[current].desc}</p>
        <Button title="See Services" />
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-0 flex items-center justify-between px-5 z-10">
        <button
          onClick={prevSlide}
          className="p-2 bg-black bg-opacity-50 rounded-full hover:bg-opacity-75 transition"
        >
          <FaChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="p-2 bg-black bg-opacity-50 rounded-full hover:bg-opacity-75 transition"
        >
          <FaChevronRight size={24} />
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-5 w-full flex justify-center space-x-2 z-10">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition ${
              index === current ? "bg-white" : "bg-gray-400"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default HomeCarousel;
