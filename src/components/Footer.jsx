import React from "react";
import { LinkedInIcon, InstagramIcon, TwitterIcon } from "./icons";

const Footer = ({ id }) => {
  const socialPlatforms = [
    { name: "LinkedIn", icon: <LinkedInIcon />, url: "#" },
    { name: "Instagram", icon: <InstagramIcon />, url: "#" },
    { name: "Twitter", icon: <TwitterIcon />, url: "#" },
  ];

  return (
    <footer id={id} className="bg-gray-800 text-white py-10">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-4">
          <a href="mailto:contact@belajarln.com" className="hover:text-blue-400 transition-colors duration-300">
            contact@belajarlinkedin.id
          </a>
        </div>
        <div className="flex justify-center space-x-6 mb-6">
          {socialPlatforms.map((platform) => (
            <a key={platform.name} href={platform.url} className="text-gray-400 hover:text-white transition-colors duration-300" aria-label={platform.name}>
              {platform.icon}
            </a>
          ))}
        </div>
        <p className="text-gray-500 text-sm">© {new Date().getFullYear()} BelajarLinkedIn. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
