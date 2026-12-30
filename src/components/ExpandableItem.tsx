import { ReactNode, useId, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import Collapse from './Collapse';

interface Props { title: string; role: string; period: string; note?: string; logo?: string; children?: ReactNode }

/** A row that opens on click. Without children it is a plain row. */
const ExpandableItem = ({ title, role, period, note, logo, children }: Props) => {
  const [open, setOpen] = useState(false);
  const id = useId();

  const text = (
    <span className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <span className="flex-1">
        <span className="flex items-center gap-2">
          <span className="text-lg font-bold">{title}</span>
          {children && (
            <ChevronRight size={18} aria-hidden="true" className={`text-slate-400 transition-transform duration-300 ${open ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
          )}
        </span>
        <span className="block text-sm font-medium text-slate-600 dark:text-neutral-400">{role}</span>
        {note && <span className="mt-1 block text-sm font-semibold text-blue-600 dark:text-blue-400">{note}</span>}
      </span>
      <span className="muted whitespace-nowrap pt-1 text-sm">{period}</span>
    </span>
  );
  const row = logo ? (
    <span className="flex items-start gap-4">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white p-2 dark:border-neutral-700">
        <img src={logo} alt="" className="max-h-full max-w-full object-contain" />
      </span>
      {text}
    </span>
  ) : text;

  return (
    <div className="border-b border-slate-200 last:border-0 dark:border-neutral-800">
      <h3>
        {children ? (
          <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="group -mx-4 block w-[calc(100%+2rem)] rounded-lg px-4 py-4 text-left transition-colors hover:bg-slate-50 dark:hover:bg-neutral-900/50">
            {row}
          </button>
        ) : (
          <span className="block py-4">{row}</span>
        )}
      </h3>
      {children && <Collapse id={id} open={open}><div className="pb-6 pt-1">{children}</div></Collapse>}
    </div>
  );
};

export default ExpandableItem;
