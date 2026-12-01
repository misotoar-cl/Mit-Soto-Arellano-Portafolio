import React, { useState } from 'react';
import { Project, ProjectCategory } from '../types/portfolio';
import { PROJECTS } from '../data/portfolioData';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';
import { ArrowUpRight, Folder } from 'lucide-react';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  const filterTabs: { id: ProjectCategory; label: string; count: number }[] = [
    { id: 'all', label: 'Todos', count: PROJECTS.length },
    { id: 'discovery', label: 'Discovery', count: PROJECTS.filter(p => p.category === 'discovery').length },
    { id: 'estrategia', label: 'Estrategia', count: PROJECTS.filter(p => p.category === 'estrategia').length },
    { id: 'lean-inception', label: 'Inception', count: PROJECTS.filter(p => p.category === 'lean-inception').length },
    { id: 'delivery', label: 'Delivery', count: PROJECTS.filter(p => p.category === 'delivery').length },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-8 max-w-5xl mx-auto" aria-labelledby="projects-title">
      
      {/* Finder Header with Filter Segmented Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-8 border-b border-[#d8dde4] gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-sans font-medium text-zinc-600 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#007aff]" aria-hidden="true" />
            <span className="font-semibold text-zinc-900">Casos de Estudio</span>
            <span className="text-zinc-400">·</span>
            <span>Finder / Proyectos</span>
          </div>
          <h1 id="projects-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk']">
            Proyectos Seleccionados
          </h1>
        </div>

        {/* Vintage Mac OS X Segmented Filter Bar */}
        <div 
          className="flex items-center mac-segmented-group rounded-md p-0.5 text-xs font-sans select-none self-start sm:self-auto"
          role="group" 
          aria-label="Filtro de proyectos por categoría"
        >
          {filterTabs.map((tab, idx) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              aria-pressed={activeFilter === tab.id}
              aria-label={`Filtrar por ${tab.label}: ${tab.count} proyectos`}
              className={`px-3 py-1 text-xs font-medium transition-all duration-150 cursor-pointer focus-visible:outline-none ${
                activeFilter === tab.id
                  ? 'mac-segmented-btn-active font-bold rounded-xs'
                  : 'text-zinc-700 hover:text-black hover:bg-white/30'
              } ${idx > 0 && activeFilter !== tab.id ? 'border-l border-[#b5b5b5]' : ''}`}
            >
              <span>{tab.label}</span>
              <span className="ml-1 text-[10px] opacity-75">({tab.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid (Finder Items) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredProjects.map((project, idx) => (
          <button
            type="button"
            key={project.id}
            onClick={() => onSelectProject(project)}
            aria-label={`Ver ficha y caso de estudio: ${project.title}. ${project.tagline}`}
            className="group p-5 rounded-xl bg-gradient-to-b from-white to-[#f7f8fa] border border-[#cbd0d8] hover:border-[#007aff] transition-all cursor-pointer flex flex-col justify-between text-left shadow-xs hover:shadow-md focus-visible:outline-none"
          >
            <div>
              {/* Meta Topline with Folder Badge */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#e2e5eb] text-xs font-mono">
                <div className="flex items-center gap-2 text-zinc-600">
                  <Folder className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />
                  <span className="tabular-nums font-bold">0{idx + 1}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                </div>
                <span className="text-[#007aff] uppercase tracking-wider text-[10px] font-bold bg-[#eef5ff] px-2 py-0.5 rounded-full border border-[#d0e2ff]">
                  {project.category}
                </span>
              </div>

              {/* Schematic Frame */}
              <div className="h-36 rounded-lg border border-[#d8dde4] bg-[#f9fafc] mb-4 overflow-hidden relative group-hover:border-[#007aff]/40 transition-colors">
                <ProjectPreviewVisual project={project} />
              </div>

              {/* Title & Tagline */}
              <h2 className="text-lg font-bold font-sans text-zinc-900 group-hover:text-[#0060d4] transition-colors tracking-tight">
                {project.title}
              </h2>

              <p className="mt-1.5 text-xs text-zinc-600 font-light line-clamp-2 leading-relaxed">
                {project.tagline}
              </p>
            </div>

            {/* Impact Metric & Aqua Pill Action */}
            <div className="mt-5 pt-3 border-t border-[#e2e5eb] flex items-center justify-between text-xs font-sans">
              {project.metrics.length > 0 ? (
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[#0060d4] font-bold text-sm tabular-nums">
                    {project.metrics[0].value}
                  </span>
                  <span className="text-zinc-500 text-[10px] uppercase font-medium">
                    {project.metrics[0].label}
                  </span>
                </div>
              ) : (
                <span className="text-zinc-400 text-[10px] uppercase font-mono">Service Design</span>
              )}

              <span className="aqua-btn-metal px-3 py-1 rounded-md text-[11px] font-bold text-zinc-800 group-hover:text-black flex items-center gap-1 transition-colors">
                <span>Ver Caso</span>
                <ArrowUpRight className="w-3 h-3 text-[#007aff] stroke-[2.5]" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>

    </section>
  );
};
