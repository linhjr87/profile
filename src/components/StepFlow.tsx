import { ArrowRight } from 'lucide-react';

interface Props { steps: { name: string; detail?: string }[]; label?: string; className?: string }

/** Short step names joined by arrows. `detail` shows as a tooltip. */
const StepFlow = ({ steps, label, className = '' }: Props) => (
  <ol className={`flex flex-wrap items-center gap-2 text-sm font-semibold ${className}`} aria-label={label}>
    {steps.map((step, index) => (
      <li key={step.name} className="flex items-center gap-2" title={step.detail}>
        {index > 0 && <ArrowRight size={16} className="text-blue-500" aria-hidden="true" />}
        <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">{step.name}</span>
      </li>
    ))}
  </ol>
);

export default StepFlow;
