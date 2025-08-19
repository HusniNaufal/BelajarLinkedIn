import React from "react";
import { ProfileIcon, StrategyIcon, NetworkingIcon } from "./icons";

const FeaturesSection = ({ id }) => {
  const features = [
    {
      id: 1,
      icon: <ProfileIcon />,
      title: "Optimized LinkedIn Profile",
      description: "Learn how to create a professional and ATS-friendly LinkedIn profile to attract recruiters.",
    },
    {
      id: 2,
      icon: <StrategyIcon />,
      title: "Job Hunting Strategies",
      description: "Master effective strategies for finding and applying for your dream job through LinkedIn.",
    },
    {
      id: 3,
      icon: <NetworkingIcon />,
      title: "Networking Tips",
      description: "Build and expand your professional network with proven tips from industry experts.",
    },
  ];

  return (
    <section id={id} className="bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Why Join Our Class?</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature) => (
            <div key={feature.id} className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
