// src/components/Footer.jsx
import React from "react";

function Footer() {
  return (
    <footer className="bg-green-900 text-white py-8 mt-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        {/* Left side: Brand */}
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h1 className="text-2xl font-bold">The Movie Search</h1>
          <p className="text-sm text-gray-300">Team</p>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <img
              src="github-142-svgrepo-com.svg"
              className="w-8 h-8 hover:opacity-80 transition"
              alt="GitHub logo"
            />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <img
              src="linkedin-svgrepo-com.svg"
              className="w-8 h-8 hover:opacity-80 transition"
              alt="LinkedIn logo"
            />
          </a>
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <img
              src="instagram-svgrepo-com.svg"
              className="w-8 h-8 hover:opacity-80 transition"
              alt="Instagram logo"
            />
          </a>
        </div>
      </div>

      <div className="mt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} The Movie Search. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
