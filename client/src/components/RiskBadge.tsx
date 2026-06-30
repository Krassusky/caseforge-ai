interface RiskBadgeProps {
  value: 'High' | 'Medium' | 'Low';
  type?: 'likelihood' | 'impact';
}

const colors = {
  High: 'bg-danger/20 text-danger border-danger/30',
  Medium: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  Low: 'bg-accent/20 text-accent border-accent/30',
};

export default function RiskBadge({ value, type }: RiskBadgeProps) {
  const label = type ? `${type === 'likelihood' ? 'L' : 'I'}: ${value}` : value;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide ${colors[value]}`}
    >
      {label}
    </span>
  );
}
