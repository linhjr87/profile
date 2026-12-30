import { ReactNode, useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

interface Props { label: string; title: string; onClose: () => void; children: ReactNode }

/** A reading window on top of the page. Escape, the close button and the backdrop all close it. */
const Dialog = ({ label, title, onClose, children }: Props) => {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      className="m-auto h-[100dvh] max-h-none w-full max-w-none bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-black/60 dark:bg-neutral-950 dark:text-neutral-100 sm:h-auto sm:max-h-[88vh] sm:max-w-3xl sm:rounded-2xl sm:border sm:border-slate-200 sm:dark:border-neutral-800"
    >
      <article>
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 dark:border-neutral-800 dark:bg-neutral-950 sm:px-10">
          <div>
            <p className="muted text-sm">{label}</p>
            <h2 id={titleId} className="text-xl font-extrabold leading-snug sm:text-2xl">{title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-3 grid h-11 w-11 shrink-0 place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800">
            <X size={22} />
          </button>
        </header>
        <div className="space-y-7 px-6 pb-10 pt-6 sm:px-10">{children}</div>
      </article>
    </dialog>
  );
};

export const Lead = ({ children }: { children: ReactNode }) => (
  <p className="justified text-base font-medium leading-relaxed sm:text-lg">{children}</p>
);

export default Dialog;
