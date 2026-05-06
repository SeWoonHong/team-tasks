import { Task } from '@/types/task';
import { isPast, parseISO } from 'date-fns';

interface StatsBarProps {
  tasks: Task[];
}

export function StatsBar({ tasks }: StatsBarProps) {
  const total = tasks.length;
  const todo = tasks.filter((t) => t.status === 'todo').length;
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
  const done = tasks.filter((t) => t.status === 'done').length;
  const overdue = tasks.filter(
    (t) => t.dueDate && t.status !== 'done' && isPast(parseISO(t.dueDate))
  ).length;

  const donePercent = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {[
        { label: '전체', value: total, color: 'text-foreground', bg: 'bg-muted/50' },
        { label: '할 일', value: todo, color: 'text-slate-600', bg: 'bg-slate-100' },
        { label: '진행 중', value: inProgress, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: '완료', value: done, color: 'text-green-600', bg: 'bg-green-50', extra: `${donePercent}%` },
      ].map(({ label, value, color, bg, extra }) => (
        <div key={label} className={`${bg} rounded-xl px-4 py-3`}>
          <p className="text-xs text-muted-foreground font-medium">{label}</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className={`text-2xl font-bold ${color}`}>{value}</span>
            {extra && <span className="text-xs text-muted-foreground">{extra}</span>}
          </div>
        </div>
      ))}
      {overdue > 0 && (
        <div className="sm:col-span-4 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5 flex items-center gap-2">
          <span className="w-2 h-2 bg-red-500 rounded-full shrink-0" />
          <p className="text-sm text-red-700">
            마감 기한이 지난 일감이 <strong>{overdue}개</strong> 있습니다.
          </p>
        </div>
      )}
    </div>
  );
}
