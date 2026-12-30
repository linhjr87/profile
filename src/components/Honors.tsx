import { Award, Medal } from 'lucide-react';
import { HONORS } from '../constants';
import Section from './Section';

const MEDALS = {
  gold: 'text-yellow-500',
  silver: 'text-slate-400 dark:text-slate-300',
  bronze: 'text-amber-700 dark:text-amber-600',
};

const Honors = () => (
  <Section id="honors" title="Honors & Awards">
    <ul className="grid gap-1 rounded-2xl border border-stone-200 p-2 dark:border-neutral-800 sm:grid-cols-2 sm:p-4">
      {HONORS.map((honor) => (
        <li key={honor.title + honor.detail} className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-stone-100 dark:hover:bg-neutral-900">
          {honor.medal ? (
            <Medal className={`mt-0.5 h-5 w-5 shrink-0 ${MEDALS[honor.medal]}`} aria-hidden="true" />
          ) : (
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" aria-hidden="true" />
          )}
          <div>
            <h3 className="font-bold leading-snug">{honor.mark}, {honor.title}</h3>
            <p className="body phrases">{honor.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

export default Honors;
