import React from 'react';
import { Heart, Linkedin, Github, Instagram, Youtube } from 'lucide-react';
import { personalInfo } from '../mockData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">
              <span className="text-white">Piyush</span>
              <span className="text-cyan-400">.</span>
            </h3>
            <p className="text-gray-500 text-sm">
              Video Editor & Web Developer
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-cyan-500 hover:border-cyan-500 transition-all duration-300 group"
            >
              <Linkedin className="text-gray-400 group-hover:text-black transition-colors" size={18} />
            </a>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-cyan-500 hover:border-cyan-500 transition-all duration-300 group"
            >
              <Github className="text-gray-400 group-hover:text-black transition-colors" size={18} />
            </a>
            <a
              href={personalInfo.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 group"
            >
              <Instagram className="text-gray-400 group-hover:text-black transition-colors" size={18} />
            </a>
            <a
              href={personalInfo.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 group"
            >
              <Youtube className="text-gray-400 group-hover:text-black transition-colors" size={18} />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-gray-500 text-sm flex items-center gap-1 justify-center md:justify-end">
              Made with <Heart className="text-red-500" size={14} fill="currentColor" /> by Piyush
            </p>
            <p className="text-gray-600 text-xs mt-1">
              © {currentYear} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;