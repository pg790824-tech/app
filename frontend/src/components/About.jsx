import React from 'react';
import { personalInfo } from '../mockData';
import { Mail, MapPin, Linkedin, Github, Instagram, Youtube } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80"
                alt="Professional workspace"
                className="rounded-2xl shadow-2xl shadow-cyan-500/20 border border-white/10"
              />
              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-cyan-500 to-blue-600 p-6 rounded-2xl shadow-xl">
                <p className="text-black font-bold text-3xl">{personalInfo.experience}</p>
                <p className="text-black/80 text-sm">Experience</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-orange-500/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl"></div>
          </div>

          {/* Right side - Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">About </span>
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Me
              </span>
            </h2>

            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              {personalInfo.bio}
            </p>

            {/* Info Cards */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-lg border border-white/10 hover:border-cyan-400/50 transition-colors">
                <Mail className="text-cyan-400" size={24} />
                <div>
                  <p className="text-gray-500 text-xs">Email</p>
                  <p className="text-white font-semibold">{personalInfo.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-lg border border-white/10 hover:border-cyan-400/50 transition-colors">
                <MapPin className="text-cyan-400" size={24} />
                <div>
                  <p className="text-gray-500 text-xs">Location</p>
                  <p className="text-white font-semibold">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-cyan-500 hover:border-cyan-500 transition-all duration-300 group"
              >
                <Linkedin className="text-gray-400 group-hover:text-black transition-colors" size={20} />
              </a>
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-cyan-500 hover:border-cyan-500 transition-all duration-300 group"
              >
                <Github className="text-gray-400 group-hover:text-black transition-colors" size={20} />
              </a>
              <a
                href={personalInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 group"
              >
                <Instagram className="text-gray-400 group-hover:text-black transition-colors" size={20} />
              </a>
              <a
                href={personalInfo.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 group"
              >
                <Youtube className="text-gray-400 group-hover:text-black transition-colors" size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;