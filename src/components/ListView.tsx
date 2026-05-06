'use client';

import { Task, TaskStatus, STATUS_LABELS } from '@/types/task';
import { PriorityBadge } from './PriorityBadge';
import { Avatar } from './Avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Pencil, Trash2, ArrowRight } from 'lucide-react';
import { format, parseISO, isPast } from 'date-fns';
import { ko } from 'date-fns/locale';

const NEXT_STATUS: Partial<Record<TaskStatus, TaskStatus>> = {
  todo: 'in-progress',
  'in-progress': 'done',
};

const STATUS_BADGE: Record<TaskStatus, string> = {
  todo: 'bg-slate-100 text-slate-600 border-slate-200',
  'in-progress': 'bg-blue-100 text-blue-700 border-blue-200',
  done: 'bg-green-100 text-green-700 border-green-200',
};

interface ListViewProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, status: TaskStatus) => void;
}

export function ListView({ tasks, onEdit, onDelete, onMove }: ListViewProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted-foreground gap-2">
        <p className="text-lg font-medium">일감이 없습니다</p>
        <p className="text-sm">새 일감을 추가해 보세요.</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-border rounded-xl border overflow-hidden bg-background">
      {tasks.map((task) => {
        const nextStatus = NEXT_STATUS[task.status];
        const isOverdue = task.dueDate && task.status !== 'done' && isPast(parseISO(task.dueDate));

        return (
          <div key={task.id} className="group flex items-center gap-4 px-4 py-3 hover:bg-muted/30 transition-colors">
            <Checkbox
              checked={task.status === 'done'}
              onCheckedChange={(checked) =>
                onMove(task.id, checked ? 'done' : 'todo')
              }
              className="shrink-0"
            />

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-sm font-medium ${task.status === 'done' ? 'line-through text-muted-foreground' : ''}`}>
                  {task.title}
                </span>
                <Badge variant="outline" className={`text-xs ${STATUS_BADGE[task.status]}`}>
                  {STATUS_LABELS[task.status]}
                </Badge>
              </div>
              {task.description && (
                <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-xl">
                  {task.description}
                </p>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <PriorityBadge priority={task.priority} />
              <div className="flex items-center gap-1.5">
                <Avatar name={task.assignee} size="sm" />
                <span className="text-xs text-muted-foreground w-16 truncate">{task.assignee}</span>
              </div>
              {task.dueDate && (
                <span className={`text-xs w-12 text-right ${isOverdue ? 'text-red-500 font-medium' : 'text-muted-foreground'}`}>
                  {format(parseISO(task.dueDate), 'M/d', { locale: ko })}
                </span>
              )}
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex h-7 w-7 items-center justify-center rounded-md opacity-0 transition-opacity hover:bg-accent group-hover:opacity-100 shrink-0">
                <MoreHorizontal className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onEdit(task)}>
                  <Pencil className="h-3.5 w-3.5 mr-2" />수정
                </DropdownMenuItem>
                {nextStatus && (
                  <DropdownMenuItem onClick={() => onMove(task.id, nextStatus)}>
                    <ArrowRight className="h-3.5 w-3.5 mr-2" />
                    {STATUS_LABELS[nextStatus]}(으)로 이동
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-red-600 focus:text-red-600"
                  onClick={() => onDelete(task.id)}
                >
                  <Trash2 className="h-3.5 w-3.5 mr-2" />삭제
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      })}
    </div>
  );
}
