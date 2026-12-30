import { useState } from 'react';
import { Clapperboard, FileText, Images, MessageSquareText, ScanEye, ScanSearch, Stethoscope } from 'lucide-react';
import { COURSEWORK } from '../constants';
import { Coursework as Item } from '../types';
import ReportDialog from './ReportDialog';

const ICONS: Record<string, typeof FileText> = {
  bert: MessageSquareText,
  recommender: Clapperboard,
  yolo: ScanSearch,
  unet: Stethoscope,
  vit: ScanEye,
  gan: Images,
};

const Coursework = () => {
  const [reading, setReading] = useState<Item | null>(null);

  return (
    <>
      <h3 className="mt-14 text-xl font-extrabold">University coursework</h3>
      <p className="body mt-2">
        During my degree I worked through six areas of machine learning, from language and recommendation to vision and image
        generation. Each one has a short report on how the method works, what published studies found, and what to watch for.
      </p>
      <ul className="mt-5 overflow-hidden rounded-2xl border border-slate-200 dark:border-neutral-800">
        {COURSEWORK.map((item) => {
          const Icon = ICONS[item.id] ?? FileText;
          return (
            <li key={item.id} className="border-b border-slate-200 last:border-0 dark:border-neutral-800">
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`${item.title}, open report`}
                onClick={() => setReading(item)}
                className="group flex w-full items-center gap-4 px-4 py-4 text-left transition-colors hover:bg-slate-50 dark:hover:bg-neutral-900/50 sm:px-5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-stone-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-900 sm:h-12 sm:w-12">
                  <Icon className="h-5 w-5 text-stone-700 dark:text-neutral-300" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold leading-snug sm:text-lg">{item.title}</span>
                  <span className="muted block text-sm">{item.methods.join(', ')}</span>
                </span>
                <span className="muted hidden w-20 shrink-0 text-right text-sm sm:block">{item.date}</span>
                <span className="flex shrink-0 items-center gap-1.5 rounded-lg bg-stone-100 px-3 py-2 text-sm font-bold transition-colors group-hover:bg-blue-50 group-hover:text-blue-700 dark:bg-neutral-800 dark:group-hover:bg-blue-900/30 dark:group-hover:text-blue-300">
                  <FileText size={16} aria-hidden="true" /> <span className="hidden sm:inline">Report</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {reading && <ReportDialog item={reading} onClose={() => setReading(null)} />}
    </>
  );
};

export default Coursework;
