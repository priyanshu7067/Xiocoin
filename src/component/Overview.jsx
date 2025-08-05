import React from "react";
import awardImage from '../assets/images/overview.webp'; // your uploaded image
import { FaNetworkWired, FaUsers, FaShieldAlt, FaChartLine } from "react-icons/fa";

const Overview = () => {
  return (
    <section className="bg-[#0B0C2A] text-white sm:px-8 md:px-12 font-sans">
      <div className="max-w-7xl mx-auto bg-gradient-to-br from-[#0B0C2A] to-[#151530] p-6 sm:p-10 md:p-12 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Text Content */}
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 ">Overview</h2>
          <p className="text-gray-300 mb-8 leading-tight text-sm sm:text-base ">
            Mr Mint believes in instrumenting and prospecting the world of Web 3.0
            so that we can prosper in this Digital Universe. In this Web 3.0 era,
            Mr Mint is leading the charge, guiding the people towards a
            decentralized future where possibilities are truly limitless.
          </p>

          <div className="space-y-6">
            {/* Icon + Text rows */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full border border-pink-500">
                <FaNetworkWired className="text-pink-500 text-xl" />
              </div>
              <p className="text-white font-medium text-sm sm:text-base">Empowering you in Web 3.0 World</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full border border-blue-400">
                <FaUsers className="text-blue-400 text-xl" />
              </div>
              <p className="text-white font-medium text-sm sm:text-base">
                Opportunities to Explore, Engage & Earn More
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full border border-cyan-400">
                <FaShieldAlt className="text-cyan-400 text-xl" />
              </div>
              <p className="text-white font-medium text-sm sm:text-base">Reliable & Secure</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full border border-purple-400">
                <FaChartLine className="text-purple-400 text-xl" />
              </div>
              <p className="text-white font-medium text-sm sm:text-base">Ensuring Sustainable Growth</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={awardImage}
            alt="Award"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Overview;