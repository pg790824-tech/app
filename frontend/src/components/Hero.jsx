import React from 'react';
import { ArrowDown, Play, Code } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo } from '../mockData';

const Hero = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center">
          {/* Greeting */}
          <div className="inline-block mb-6">
            <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase bg-cyan-400/10 px-4 py-2 rounded-full border border-cyan-400/20">
              {personalInfo.experience} of Experience
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="text-white">Hi, I'm </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </h1>

          {/* Title with icons */}
          <div className="flex items-center justify-center gap-4 mb-6 flex-wrap">
            <div className="flex items-center gap-2 text-2xl md:text-3xl lg:text-4xl">
              <Play className="text-orange-500" size={32} />
              <span className="text-gray-300 font-semibold">Video Editor</span>
            </div>
            <span className="text-cyan-400 text-3xl">&</span>
            <div className="flex items-center gap-2 text-2xl md:text-3xl lg:text-4xl">
              <Code className="text-cyan-400" size={32} />
              <span className="text-gray-300 font-semibold">Web Developer</span>
            </div>
          </div>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12">
            {personalInfo.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Button
              onClick={scrollToProjects}
              className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-8 py-6 rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
            >
              View My Work
            </Button>
            <Button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-transparent hover:bg-white/10 text-white font-semibold px-8 py-6 rounded-full text-lg border-2 border-white/20 hover:border-cyan-400 transition-all duration-300"
            >
              Get In Touch
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="mt-20 animate-bounce">
            <ArrowDown className="text-cyan-400 mx-auto" size={32} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;