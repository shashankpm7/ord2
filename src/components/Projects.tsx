import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/content';
import { TiltCard } from './TiltCard';
import { Modal } from './Modal';
import { MagneticButton } from './MagneticButton';

const FILTER_CATEGORIES: ProjectCategory[] = [
  'All',
  'Roads',
  'Dams',
  'Flood Protection',
  'Bridges',
];

interface ProjectsProps {
  onRequestProposal: (subject?: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onRequestProposal }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0A0A0A] py-24 sm:py-32 topo-pattern"
    >
      <div
        aria-hidden="true"
        className="animate-orb pointer-events-none absolute top-1/3 right-[-120px] h-[440px] w-[440px] rounded-full bg-[#FFC400]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase">
              Featured Case Studies
            </p>
            <h2
              className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Infrastructure Engineered to Endure.
            </h2>
          </motion.div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects by sector"
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] p-1.5 backdrop-blur-md"
          >
            {FILTER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#0A0A0A]'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#FFC400]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                layoutId={`project-card-${project.id}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={
                  selectedCategory === 'All'
                    ? project.spanClass
                    : 'md:col-span-3 lg:col-span-6'
                }
              >
                <TiltCard
                  maxTilt={5}
                  cursorMode="view"
                  role="button"
                  tabIndex={0}
                  ariaLabel={`View case study: ${project.title}`}
                  onClick={() => setActiveProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  className="group relative flex min-h-[360px] h-full flex-col justify-end overflow-hidden rounded-[22px] border border-white/12 bg-[#141414] transition-all duration-300 hover:border-[#FFC400]/55 hover:shadow-[0_0_40px_rgba(255,196,0,0.16)] sm:min-h-[410px]"
                >
                  {/* Background image with subtle desaturation + hover zoom */}
                  <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#1C1C1C] via-[#111111] to-[#0A0A0A]">
                    {!failedImages[project.id] && (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover grayscale-[28%] contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-[#0A0A0A]/15"
                    />
                  </div>

                  {/* Card Foreground Content */}
                  <div className="relative z-10 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-white/75">
                      <span className="font-semibold text-[#FFC400]">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#FFC400]/80" />
                        {project.location}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-[#FFC400]">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/70">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-white/12 pt-4">
                      <span className="text-xs font-medium text-white/65 tabular-nums">
                        Contract Value: <strong className="text-white">{project.valueRange}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FFC400]">
                        Case Study
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Detail Modal with layoutId */}
      <Modal
        isOpen={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
        title={activeProject?.title ?? ''}
        subtitle={
          activeProject
            ? `${activeProject.category} · ${activeProject.location} · ${activeProject.year}`
            : ''
        }
        layoutId={activeProject ? `project-card-${activeProject.id}` : undefined}
        maxWidthClass="max-w-4xl"
      >
        {activeProject && (
          <div className="space-y-7">
            <div className="relative h-60 overflow-hidden rounded-2xl border border-white/12 bg-[#161616] sm:h-72">
              {!failedImages[activeProject.id] && (
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover grayscale-[20%] contrast-[1.06]"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent"
              />
              <div className="absolute right-5 bottom-4 left-5 flex flex-wrap items-center justify-between gap-2 text-xs text-white/80">
                <span>Client: {activeProject.clientType}</span>
                <span className="font-semibold text-[#FFC400] tabular-nums">
                  {activeProject.valueRange}
                </span>
              </div>
            </div>

            {/* Key Project Stats Row */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {activeProject.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5"
                >
                  <p className="font-display text-xl font-bold text-[#FFC400] tabular-nums">
                    {m.value}
                  </p>
                  <p className="mt-0.5 text-xs text-white/60">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Overview */}
            <div>
              <h4 className="font-display text-sm font-semibold tracking-wider text-[#FFC400] uppercase">
                Project Overview
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-[15px]">
                {activeProject.overview}
              </p>
            </div>

            {/* Scope of Works */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <h4 className="font-display text-sm font-semibold tracking-wider text-[#FFC400] uppercase">
                Scope of Works
              </h4>
              <ul className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeProject.scope.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC400]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenge / Solution / Outcome */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="border-t border-white/12 pt-4">
                <h4 className="font-display text-sm font-semibold text-white">
                  Engineering Challenge
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {activeProject.challenge}
                </p>
              </div>
              <div className="border-t border-white/12 pt-4">
                <h4 className="font-display text-sm font-semibold text-white">
                  Technical Solution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {activeProject.solution}
                </p>
              </div>
              <div className="border-t border-[#FFC400]/45 pt-4">
                <h4 className="font-display text-sm font-semibold text-[#FFC400]">
                  Delivered Outcome
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {activeProject.outcome}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <p className="text-xs text-white/55">
                Planning a similar project in Oman? Request our technical prequalification sheet.
              </p>
              <MagneticButton
                variant="primary"
                size="md"
                showArrow
                onClick={() => {
                  const category = activeProject.category;
                  setActiveProject(null);
                  onRequestProposal(category);
                }}
              >
                Discuss Similar Project
              </MagneticButton>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
