import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, FileSearch, FileText, Github, Globe, Network, RotateCcw, SlidersHorizontal, Workflow } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import Coursework from './Coursework';
import Dialog, { Lead } from './Dialog';
import Section from './Section';
import TagList from './TagList';
import Thesis from './Thesis';

const ICONS: Record<string, typeof Workflow> = {
  'evidence-first-rag': FileSearch,
  'multi-agent-research': Network,
  'workflow-automation': Workflow,
  'llm-evaluation': SlidersHorizontal,
  'multimodal-buildings': Building2,
};

const ProjectEntry = ({ project }: { project: Project }) => {
  const [open, setOpen] = useState(false);
  const Icon = ICONS[project.id] ?? FileSearch;
  const planned = project.status === 'In design';

  return (
    <motion.li
      id={project.id}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="group relative flex gap-4 sm:gap-8"
    >
      <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-stone-200 bg-white shadow-sm transition-transform duration-300 group-hover:scale-110 dark:border-neutral-700 dark:bg-neutral-900 sm:h-14 sm:w-14">
        <Icon className="h-5 w-5 text-stone-700 dark:text-neutral-300 sm:h-6 sm:w-6" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1 pt-1">
        <h3 className="text-lg font-bold transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400 sm:text-xl">{project.title}</h3>
        <p className="mt-1 text-sm font-medium">
          <span className="text-amber-700 dark:text-amber-400">{project.status}</span>
          <span className="muted">, {project.area}</span>
        </p>
        <p className="body mt-2">{project.overview}</p>
        <TagList items={project.stack} label={planned ? 'Planned stack' : 'Stack'} className="mt-3" />

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            className="flex min-h-9 items-center gap-2 rounded-lg bg-stone-900 px-3.5 text-sm font-bold text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-black"
          >
            <FileText size={16} aria-hidden="true" /> View details
          </button>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="flex min-h-9 items-center gap-2 rounded-lg bg-stone-100 px-3.5 text-sm font-bold dark:bg-neutral-800"><Github size={16} /> Code</a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="flex min-h-9 items-center gap-2 rounded-lg bg-blue-50 px-3.5 text-sm font-bold text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"><Globe size={16} /> Live demo</a>
          )}
        </div>

        {open && (
          <Dialog label={`${project.status}, ${project.area}`} title={project.title} onClose={() => setOpen(false)}>
            <Lead>{project.overview}</Lead>
            <div>
              <h3 className="text-lg font-bold">The problem</h3>
              <p className="body mt-1">{project.problem}</p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Architecture</h3>
              <ol className="mt-3 grid gap-x-5 gap-y-4 md:grid-cols-5">
                {project.stages.map((stage, index) => (
                  <li key={stage.name} className="relative border-l-2 border-blue-500 pl-3 md:border-l-0 md:border-t-2 md:pl-0 md:pt-3">
                    <p className="flex items-center gap-1.5 text-sm font-bold">
                      {stage.name}
                      {index < project.stages.length - 1 && <ArrowRight size={14} className="hidden text-blue-500 md:block" aria-hidden="true" />}
                    </p>
                    <ul className="mt-1 space-y-1 text-sm leading-snug text-slate-600 dark:text-neutral-400">
                      {stage.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </li>
                ))}
              </ol>
              <p className="mt-4 flex items-start gap-2 text-sm font-medium text-blue-700 dark:text-blue-300">
                <RotateCcw size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> {project.loop}
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 md:gap-10">
              <div>
                <h3 className="text-lg font-bold">Engineering challenges</h3>
                <dl className="body mt-1 space-y-3">
                  {project.challenges.map((item) => (
                    <div key={item.issue}><dt className="font-semibold text-slate-800 dark:text-neutral-100">{item.issue}</dt><dd>{item.approach}</dd></div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="text-lg font-bold">{project.results ? 'Measured results' : 'How it will be measured'}</h3>
                {project.results ? (
                  <ul className="bullets body mt-1">{project.results.map((result) => <li key={result}>{result}</li>)}</ul>
                ) : (
                  <dl className="body mt-1 space-y-3">
                    {project.evaluation.map((item) => (
                      <div key={item.name}><dt className="font-semibold text-slate-800 dark:text-neutral-100">{item.name}</dt><dd>{item.detail}</dd></div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
            <p className="body">This builds on {project.buildsOn}.</p>
          </Dialog>
        )}
      </div>
    </motion.li>
  );
};

const allInDesign = PROJECTS.every((project) => project.status === 'In design');

const Projects = () => (
  <Section id="projects" title="Projects">
    <Thesis />

    <h3 className="mt-12 text-xl font-extrabold">{allInDesign ? 'In design' : 'Other projects'}</h3>
    <p className="body mb-7 mt-2">
      {allInDesign
        ? 'Five AI systems I’m designing across RAG, agents, automation, fine-tuning and multimodal AI. None is deployed yet, so each one shows how it will be measured rather than results.'
        : 'AI systems at different stages. Each one shows its current status, and results appear only once they are measured.'}
    </p>
    <ol className="relative space-y-10 sm:space-y-12">
      <li aria-hidden="true" className="absolute bottom-0 left-[19px] top-4 w-px border-l-2 border-dashed border-stone-200 dark:border-neutral-800 sm:left-[27px]" />
      {PROJECTS.map((project) => <ProjectEntry key={project.id} project={project} />)}
    </ol>

    <Coursework />
  </Section>
);

export default Projects;
