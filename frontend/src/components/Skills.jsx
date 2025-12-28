import React from 'react';
import { personalInfo } from '../mockData';
import { Code, Film, Wrench, Palette } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Skills & </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Tools and technologies I work with daily
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Video Editing Skills */}
          <Card className="bg-gradient-to-br from-orange-500/10 to-transparent border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <Film className="text-orange-500" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">Video Editing</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {personalInfo.skills.videoEditing.map((skill, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-orange-500/10 hover:border-orange-500/30 transition-all duration-300"
                  >
                    <p className="text-gray-300 font-medium text-sm">{skill}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Web Development Skills */}
          <Card className="bg-gradient-to-br from-cyan-500/10 to-transparent border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <Code className="text-cyan-500" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">Web Development</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {personalInfo.skills.webDevelopment.map((skill, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-all duration-300"
                  >
                    <p className="text-gray-300 font-medium text-sm">{skill}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Skills */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Palette className="text-cyan-400" size={28} />
            </div>
            <p className="text-white font-semibold">Creative Direction</p>
            <p className="text-gray-500 text-sm">Visual Storytelling</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Film className="text-orange-400" size={28} />
            </div>
            <p className="text-white font-semibold">Motion Graphics</p>
            <p className="text-gray-500 text-sm">Animation & VFX</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Code className="text-cyan-400" size={28} />
            </div>
            <p className="text-white font-semibold">Full-Stack Dev</p>
            <p className="text-gray-500 text-sm">End-to-End Solutions</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Wrench className="text-orange-400" size={28} />
            </div>
            <p className="text-white font-semibold">Problem Solving</p>
            <p className="text-gray-500 text-sm">Creative Solutions</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;