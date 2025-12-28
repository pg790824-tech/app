import React, { useState } from 'react';
import { Play, ExternalLink, Code, Film } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { projects } from '../mockData';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const FilterButton = ({ value, label, icon: Icon }) => (
    <Button
      onClick={() => setFilter(value)}
      className={`${
        filter === value
          ? 'bg-cyan-500 text-black hover:bg-cyan-600'
          : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
      } font-semibold px-6 py-2 rounded-full transition-all duration-300`}
    >
      <Icon size={18} className="mr-2" />
      {label}
    </Button>
  );

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Featured </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my best work in video editing and web development
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          <FilterButton value="all" label="All Projects" icon={Play} />
          <FilterButton value="video" label="Video Editing" icon={Film} />
          <FilterButton value="web" label="Web Development" icon={Code} />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="bg-white/5 border-white/10 overflow-hidden group hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-2"
            >
              {/* Thumbnail */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  {project.category === 'video' ? (
                    <Button className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold rounded-full px-4 py-2">
                      <Play size={16} className="mr-2" />
                      Watch Video
                    </Button>
                  ) : (
                    <Button className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold rounded-full px-4 py-2">
                      <ExternalLink size={16} className="mr-2" />
                      View Live
                    </Button>
                  )}
                </div>
                {project.featured && (
                  <Badge className="absolute top-3 right-3 bg-orange-500 text-white border-0">
                    Featured
                  </Badge>
                )}
              </div>

              <CardContent className="p-6">
                {/* Category Badge */}
                <Badge
                  className={`mb-3 ${
                    project.category === 'video'
                      ? 'bg-orange-500/20 text-orange-400 border-orange-500/30'
                      : 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
                  }`}
                >
                  {project.category === 'video' ? (
                    <>
                      <Film size={14} className="mr-1" />
                      Video
                    </>
                  ) : (
                    <>
                      <Code size={14} className="mr-1" />
                      Web
                    </>
                  )}
                </Badge>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tools */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tools.slice(0, 3).map((tool, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-white/5 text-gray-300 px-2 py-1 rounded-md border border-white/10"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{project.year}</span>
                  {project.duration && <span>{project.duration}</span>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;