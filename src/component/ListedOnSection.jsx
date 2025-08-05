import React, { useEffect } from "react";
import Tilt from "react-parallax-tilt";
import AOS from "aos";
import "aos/dist/aos.css";

// Image imports
import Coinstore from "../assets/images/4.png";
import Pancakeswap from "../assets/images/3.webp";
import MEXC from "../assets/images/2.png";
import Coingecko from "../assets/images/4.png";
import Coinmarketcap from "../assets/images/4.png";

const ListedOnSection = () => {
  useEffect(() => {
    AOS.init({ duration: 100, once: true });
  }, []);

  const listings = [
    { name: "Coinstore", img: Coinstore },
    { name: "Pancakeswap", img: Pancakeswap },
    { name: "MEXC", img: MEXC },
    { name: "Coingecko", img: Coingecko },
    { name: "Coinmarketcap", img: Coinmarketcap },
  ];

  return (
    <section className="w-full py-12 px-4 bg-gradient-to-r from-[#6e00ff] via-[#9b00cc] to-[#ff007a] text-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-10" data-aos="fade-up">
          XIOCOIN Listed on
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 sm:gap-10 items-center justify-center">
          {listings.map((item, index) => (
            <Tilt
              key={index}
              tiltMaxAngleX={95}
              tiltMaxAngleY={85}
              perspective={1000}
              transitionSpeed={500}
              glareEnable={false}
              className="relative flex flex-col items-center space-y-2"
              data-aos="zoom-in"
            >
              {/* Background Glow */}
              <div className="absolute w-24 h-24 bg-white/10 rounded-full blur-xl animate-pulse -z-10" />

              {/* Logo */}
              <img
                src={item.img}
                alt={item.name}
                className="h-14 sm:h-16 md:h-20 object-contain transform transition duration-500 hover:scale-110 hover:drop-shadow-[0_0_10px_#fff]"
              />

              {/* Name */}
              <p className="text-sm sm:text-base font-medium">{item.name}</p>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ListedOnSection;
