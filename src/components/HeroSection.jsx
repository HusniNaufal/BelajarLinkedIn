import React from "react";

const HeroSection = ({ id }) => {
  return (
    <section id={id} className="bg-white py-20 md:py-32">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-4 leading-tight">Unlock Your Career Potential with LinkedIn</h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8">Belajar personal branding & networking agar lebih cepat dapat kerja.</p>
          <button className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">Join the Class</button>
        </div>
        <div className="mt-12 md:mt-20 max-w-4xl mx-auto">
          <div className="bg-gray-100 rounded-lg p-8 h-64 md:h-96 flex items-center justify-center">
            <svg viewBox="0 0 200 100" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              {/* Background shapes */}
              <circle cx="25" cy="70" r="20" fill="rgba(239, 246, 255, 1)" />
              <rect x="150" y="10" width="40" height="40" rx="8" fill="rgba(219, 234, 254, 1)" />

              {/* Central profile element */}
              <g transform="translate(90, 40)">
                <circle cx="10" cy="10" r="18" fill="white" stroke="rgba(59, 130, 246, 1)" strokeWidth="1.5" />
                <circle cx="10" cy="6" r="4" fill="rgba(59, 130, 246, 1)" />
                <path d="M 2 18 C 2 12, 18 12, 18 18 Z" fill="rgba(59, 130, 246, 1)" />
              </g>

              {/* Connecting lines */}
              <path d="M 45 65 Q 70 55, 95 50" stroke="rgba(147, 197, 253, 1)" strokeWidth="1" fill="none" strokeDasharray="2 2" />
              <path d="M 115 50 Q 135 45, 155 30" stroke="rgba(147, 197, 253, 1)" strokeWidth="1" fill="none" strokeDasharray="2 2" />

              {/* Smaller node elements */}
              <circle cx="45" cy="65" r="3" fill="rgba(96, 165, 250, 1)" />
              <circle cx="155" cy="30" r="3" fill="rgba(96, 165, 250, 1)" />
              <circle cx="70" cy="20" r="4" fill="rgba(219, 234, 254, 1)" />
              <circle cx="130" cy="80" r="5" fill="rgba(239, 246, 255, 1)" />

              {/* Growth Arrow */}
              <g transform="translate(160, 70)">
                <line x1="0" y1="20" x2="0" y2="0" stroke="rgba(147, 197, 253, 1)" strokeWidth="1.5" />
                <path d="M -4 5 L 0 0 L 4 5" stroke="rgba(147, 197, 253, 1)" strokeWidth="1.5" fill="none" />
              </g>
            </svg>
            {/* <span className="ml-4 text-gray-400 text-lg">Modern Abstract Illustration</span> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
