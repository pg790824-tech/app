import React from 'react';
import { experience } from '../mockData';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-black">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Work </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey over the past 4 years
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500"></div>

          {/* Experience Items */}
          {experience.map((exp, idx) => (
            <div
              key={idx}
              className={`relative mb-12 md:mb-16 ${
                idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left md:ml-auto'
              } md:w-1/2`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-auto md:right-0 md:transform md:-translate-x-1/2 w-4 h-4 bg-cyan-500 rounded-full border-4 border-black z-10" style={idx % 2 === 0 ? {} : { left: 'auto', right: '-2.05rem', transform: 'translateX(50%)' }}></div>

              {/* Content card */}
              <div className="ml-8 md:ml-0 bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
                {/* Year badge */}
                <div className="inline-block bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                  {exp.year}
                </div>

                {/* Role */}
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2 md:justify-end">
                  {idx % 2 !== 0 && <Briefcase className="text-cyan-400" size={20} />}
                  {exp.role}
                  {idx % 2 === 0 && <Briefcase className="text-cyan-400" size={20} />}
                </h3>

                {/* Company */}
                <p className="text-orange-400 font-semibold mb-3">{exp.company}</p>

                {/* Description */}
                <p className="text-gray-400">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;