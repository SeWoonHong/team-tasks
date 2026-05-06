'use client';

import { Task, STATUS_LABELS, TaskStatus } from '@/types/task';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PriorityBadge } from './PriorityBadge';
import { Avatar } from './Avatar';
import { MoreHorizontal, Pencil, Trash2, ArrowRight } from 'lucide-react';
import { format, parseISO, isPast } from 'date-fns';
import { ko } from 'date-fns/locale';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, status: TaskStatus) => void;
}

const NEXT_STATUS: Partial<Record<TaskStatus, TaskStatus>> = {
  todo: 'in-progress',
  'in-progress': 'done',
};

export function TaskCard({ task, onEdit, onDelete, onMove }: TaskCardProps) {
  const nextStatus = NEXT_STATUS[task.status];
  const isOverdue =
    task.dueDate && task.status !== 'done' && isPast(parseISO(task.dueDate));

  return (
    <Card className="group hover:shadow-md transition-shadow duration-150 border border-border/60">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <p className={`text-sm font-medium leading-snug flex-1 ${task.status === 'done' ? 'line-through text-muted-foreground' : ''}`}>
            {task.title}
          </p>
          <DropdownMenu>
            <DropdownMenuTrigger
              className="inline-flex h-6 w-6 items-center justify-center rounded-md opacity-0 transition-opacity hover:bg-accent group-hover:opacity-100 shrink-0"
            >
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

        {task.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>
        )}

        <div className="flex flex-wrap gap-1.5">
          <PriorityBadge priority={task.priority} />
          {task.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs px-1.5 py-0">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            <Avatar name={task.assignee} size="sm" />
            <span className="text-xs text-muted-foreground">{task.assignee}</span>
          </div>
          {task.dueDate && (
            <span className={`text-xs ${isOverdue ? 'text-red-500 font-medium' : 'text-muted-foreground'}`}>
              {format(parseISO(task.dueDate), 'M/d', { locale: ko })}
              {isOverdue && ' 지연'}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
