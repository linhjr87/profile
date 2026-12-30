interface Props { items: string[]; label: string; className?: string }

const TagList = ({ items, label, className = '' }: Props) => (
  <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
    {items.map((item) => <li key={item} className="tag">{item}</li>)}
  </ul>
);

export default TagList;
