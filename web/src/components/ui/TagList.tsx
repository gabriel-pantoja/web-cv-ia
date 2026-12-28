interface TagListProps {
  items: readonly string[];
  /** Nomes de tecnologia usam a fonte mono. */
  technical?: boolean;
}

export function TagList({ items, technical = true }: TagListProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={`rounded-md border border-border bg-surface px-2.5 py-1 ${technical ? 'font-mono text-xs' : 'text-sm'}`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
