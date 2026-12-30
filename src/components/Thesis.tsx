import { useState } from 'react';
import { FileText, Github } from 'lucide-react';
import { PERSONAL_INFO, THESIS } from '../constants';
import DataTable from './DataTable';
import Dialog, { Lead } from './Dialog';
import TagList from './TagList';

const Thesis = () => {
  const [open, setOpen] = useState(false);
  return (
    <article id="thesis" className="rounded-2xl border border-slate-200 p-5 dark:border-neutral-800 sm:p-7">
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div>
          <h3 className="text-xl font-extrabold sm:text-2xl">{THESIS.title}</h3>
          <p className="mt-1 font-medium text-slate-700 dark:text-neutral-300">{THESIS.subtitle}</p>
        </div>
        <p className="flex shrink-0 items-baseline gap-2 sm:block sm:text-right">
          <strong className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 sm:block sm:text-3xl">{THESIS.grade}</strong>
          <span className="muted text-sm">Thesis grade</span>
        </p>
      </div>
      <p className="muted mt-2 text-sm">{THESIS.context}</p>
      <p className="body mt-4">{THESIS.overview}</p>
      <p className="body mt-3"><strong className="text-slate-900 dark:text-white">My contribution:</strong> {THESIS.role}</p>
      <div className="mt-4 border-l-2 border-blue-500 pl-4 text-sm leading-relaxed text-slate-600 dark:text-neutral-300">
        <p className="font-semibold text-slate-900 dark:text-white">{THESIS.paper.title}</p>
        <p>
          {THESIS.paper.authors.map((author, index) => (
            <span key={author}>
              {index > 0 && ', '}
              <span className={author === PERSONAL_INFO.name ? 'font-bold text-slate-900 dark:text-white' : undefined}>{author}</span>
            </span>
          ))}
        </p>
        <p>
          <span className="font-medium text-amber-700 dark:text-amber-400">{THESIS.paper.status}</span>,{' '}
          <a href={THESIS.paper.url} target="_blank" rel="noreferrer" className="italic underline decoration-slate-300 underline-offset-4 hover:text-blue-600 dark:decoration-neutral-600 dark:hover:text-blue-400">{THESIS.paper.journal}</a>
        </p>
      </div>
      <TagList items={THESIS.stack} label="Technology" className="mt-4" />
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="flex min-h-9 items-center gap-2 rounded-lg bg-stone-900 px-3.5 text-sm font-bold text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-black"
        >
          <FileText size={16} aria-hidden="true" /> How it works
        </button>
        <a href={THESIS.repo} target="_blank" rel="noreferrer" className="flex min-h-9 items-center gap-2 rounded-lg bg-stone-100 px-3.5 text-sm font-bold dark:bg-neutral-800"><Github size={16} /> Code</a>
      </div>
      {open && (
        <Dialog label={`Graduation thesis, graded ${THESIS.grade}`} title={THESIS.title} onClose={() => setOpen(false)}>
          <Lead>{THESIS.overview}</Lead>
          <div>
            <h3 className="text-lg font-bold">The problem</h3>
            <p className="body mt-1.5">{THESIS.problem}</p>
          </div>
          <img
            src={THESIS.figure}
            alt="APS-WSI pipeline: a query slide goes through retrieval, a filter gate, an agent with tools, explanation and verification, and returns five confirmed cases"
            width={1500}
            height={1631}
            className="mx-auto h-auto w-full max-w-2xl rounded-xl bg-white p-2"
          />
          <div>
            <h3 className="text-lg font-bold">Step by step</h3>
            <ol className="mt-3 space-y-5">
              {THESIS.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-50 text-sm font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">{index + 1}</span>
                  <div className="min-w-0 flex-1 pt-1">
                    <h4 className="font-bold">{step.title}</h4>
                    <p className="body mt-1">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <DataTable {...THESIS.tools} />
          <div>
            <h3 className="text-lg font-bold">One case, start to finish</h3>
            <p className="body mt-1.5">{THESIS.example}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold">How it was tested</h3>
            <p className="body mb-4 mt-1.5">{THESIS.evaluation}</p>
            <DataTable {...THESIS.benchmarks} />
          </div>
          <div>
            <h3 className="text-lg font-bold">Results</h3>
            <p className="body mb-4 mt-1.5">{THESIS.results.text}</p>
            <DataTable {...THESIS.results.table} />
            <p className="body mt-4">{THESIS.results.note}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold">Limits</h3>
            <p className="body mt-1.5">{THESIS.limits}</p>
          </div>
        </Dialog>
      )}
    </article>
  );
};

export default Thesis;
