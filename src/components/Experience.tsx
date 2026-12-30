import { EXPERIENCES } from '../constants';
import ExpandableItem from './ExpandableItem';
import Section from './Section';
import StepFlow from './StepFlow';
import TagList from './TagList';

const Experience = () => (
  <Section id="experience" title="Work Experience">
    {EXPERIENCES.map((job) => (
      <ExpandableItem key={job.company} title={job.company} role={job.unit ? `${job.role}, ${job.unit}` : job.role} logo={job.logo} period={job.period}>
        {job.contributions.length > 0 && (
          <>
            <p className="body">{job.domain}</p>
            <ul className="bullets body mt-3">
              {job.contributions.map((item) => (
                <li key={item.title}>
                  <strong className="text-slate-900 dark:text-white">{item.title}:</strong> {item.detail}
                </li>
              ))}
            </ul>
            {job.research && (
              <div className="mt-6 rounded-2xl border border-slate-200 p-5 dark:border-neutral-800 sm:p-6">
                <h4 className="text-lg font-bold">{job.research.title}</h4>
                <p className="body mt-1.5">{job.research.summary}</p>
                <StepFlow steps={job.research.steps} className="mt-4" />
                <h5 className="label mt-5">Results</h5>
                <ul className="bullets body mt-1.5">
                  {job.research.results.map((result) => <li key={result}>{result}</li>)}
                </ul>
                <TagList items={job.research.stack} label="Technology" className="mt-4" />
              </div>
            )}
          </>
        )}
      </ExpandableItem>
    ))}
  </Section>
);

export default Experience;
