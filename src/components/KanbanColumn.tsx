'use client';

import { Task, TaskStatus, STATUS_LABELS } from '@/types/task';
import { TaskCard } from './TaskCard';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

const COLUMN_STYLES: Record<TaskStatus, string> = {
  todo: 'bg-slate-50 dark:bg-slate-900/50',
  'in-progress': 'bg-blue-50 dark:bg-blue-950/30',
  done: 'bg-green-50 dark:bg-green-950/30',
};

const HEADER_STYLES: Record<TaskStatus, string> = {
  todo: 'text-slate-700 dark:text-slate-300',
  'in-progress': 'text-blue-700 dark:text-blue-300',
  done: 'text-green-700 dark:text-green-300',
};

const DOT_STYLES: Record<TaskStatus, string> = {
  todo: 'bg-slate-400',
  'in-progress': 'bg-blue-500',
  done: 'bg-green-500',
};

interface KanbanColumnProps {
  status: TaskStatus;
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, status: TaskStatus) => void;
  onAdd: (status: TaskStatus) => void;
}

export function KanbanColumn({ status, tasks, onEdit, onDelete, onMove, onAdd }: KanbanColumnProps) {
  return (
    <div className={cn('rounded-xl p-4 flex flex-col gap-3 min-h-[200px]', COLUMN_STYLES[status])}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={cn('w-2 h-2 rounded-full', DOT_STYLES[status])} />
          <h2 className={cn('text-sm font-semibold', HEADER_STYLES[status])}>
            {STATUS_LABELS[status]}
          </h2>
          <span className="text-xs text-muted-foreground bg-background/70 px-1.5 py-0.5 rounded-full font-medium">
            {tasks.length}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 hover:bg-background/80"
          onClick={() => onAdd(status)}
          title="일감 추가"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex flex-col gap-2 flex-1">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onMove={onMove}
          />
        ))}
        {tasks.length === 0 && (
          <div className="flex-1 flex items-center justify-center text-xs text-muted-foreground/60 border-2 border-dashed border-border/40 rounded-lg min-h-[80px]">
            일감 없음
          </div>
        )}
      </div>
    </div>
  );
}
