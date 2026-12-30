interface Props { caption: string; head: string[]; rows: string[][]; source?: string }

const DataTable = ({ caption, head, rows, source }: Props) => (
  <div>
    <p className="mb-2 text-sm font-semibold">{caption}</p>
    <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={caption}>
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b-2 border-slate-900 dark:border-neutral-300">
            {head.map((cell) => <th key={cell} scope="col" className="py-2 pr-4 font-bold last:pr-0">{cell}</th>)}
          </tr>
        </thead>
        <tbody className="text-slate-600 dark:text-neutral-300">
          {rows.map((row) => (
            <tr key={row.join()} className="border-b border-slate-200 dark:border-neutral-800">
              {row.map((cell, index) => (
                <td key={index} className={`py-2 pr-4 align-top tabular-nums last:pr-0 ${index === 0 ? 'font-medium text-slate-900 dark:text-white' : ''}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {source && <p className="muted mt-2 text-xs">Source: {source}</p>}
  </div>
);

export default DataTable;
