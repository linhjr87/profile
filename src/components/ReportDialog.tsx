import { REPORTS } from '../reports';
import { Coursework } from '../types';
import DataTable from './DataTable';
import Dialog, { Lead } from './Dialog';
import StepFlow from './StepFlow';

const ReportDialog = ({ item, onClose }: { item: Coursework; onClose: () => void }) => {
  const report = REPORTS[item.id];

  return (
    <Dialog label={`Topic report, ${item.date}`} title={item.title} onClose={onClose}>
      <Lead>{report.summary}</Lead>

      <StepFlow steps={report.steps.map((name) => ({ name }))} label="Steps" />

      {report.sections.map((section) => (
        <section key={section.title}>
          <h3 className="text-lg font-bold">{section.title}</h3>
          <p className="body mt-1.5">{section.text}</p>
        </section>
      ))}

      <DataTable {...report.table} />

      <section>
        <h3 className="text-lg font-bold">What to watch for</h3>
        <ul className="bullets body mt-1.5">{report.watch.map((note) => <li key={note}>{note}</li>)}</ul>
      </section>

      {item.ownResults && (
        <section>
          <h3 className="text-lg font-bold">Results from my project</h3>
          <ul className="bullets body mt-1.5">{item.ownResults.map((result) => <li key={result}>{result}</li>)}</ul>
        </section>
      )}

      <footer className="border-t border-slate-200 pt-5 dark:border-neutral-800">
        <h3 className="label">References</h3>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-slate-600 dark:text-neutral-300">
          {report.refs.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer" className="underline decoration-slate-300 underline-offset-4 hover:text-blue-600 dark:decoration-neutral-600 dark:hover:text-blue-400">{source.text}</a>
            </li>
          ))}
        </ol>
        <p className="muted mt-4 text-sm">This report explains the topic. Its figures come from the sources above, not from my coursework runs.</p>
      </footer>
    </Dialog>
  );
};

export default ReportDialog;
