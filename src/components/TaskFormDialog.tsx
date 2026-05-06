'use client';

import { useState, useEffect } from 'react';
import { Task, TaskStatus, TaskPriority, TEAM_MEMBERS, STATUS_LABELS, PRIORITY_LABELS } from '@/types/task';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface TaskFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Task, 'id' | 'createdAt'>) => void;
  initialData?: Task | null;
  defaultStatus?: TaskStatus;
}

const EMPTY_FORM = {
  title: '',
  description: '',
  status: 'todo' as TaskStatus,
  priority: 'medium' as TaskPriority,
  assignee: '',
  dueDate: '',
  tags: [] as string[],
};

export function TaskFormDialog({
  open,
  onClose,
  onSubmit,
  initialData,
  defaultStatus,
}: TaskFormDialogProps) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      if (initialData) {
        setForm({
          title: initialData.title,
          description: initialData.description,
          status: initialData.status,
          priority: initialData.priority,
          assignee: initialData.assignee,
          dueDate: initialData.dueDate,
          tags: initialData.tags,
        });
        setTagInput(initialData.tags.join(', '));
      } else {
        setForm({ ...EMPTY_FORM, status: defaultStatus ?? 'todo' });
        setTagInput('');
      }
      setErrors({});
    }
  }, [open, initialData, defaultStatus]);

  function validate() {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = '제목을 입력해 주세요.';
    if (!form.assignee) e.assignee = '담당자를 선택해 주세요.';
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    const tags = tagInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    onSubmit({ ...form, tags });
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{initialData ? '일감 수정' : '새 일감 추가'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-1">
            <Label htmlFor="title">제목 *</Label>
            <Input
              id="title"
              placeholder="일감 제목"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className={errors.title ? 'border-red-400' : ''}
            />
            {errors.title && <p className="text-xs text-red-500">{errors.title}</p>}
          </div>

          <div className="space-y-1">
            <Label htmlFor="description">설명</Label>
            <Textarea
              id="description"
              placeholder="일감에 대한 설명을 입력하세요."
              rows={3}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>상태</Label>
              <Select
                value={form.status}
                onValueChange={(v) => v && setForm((f) => ({ ...f, status: v as TaskStatus }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(STATUS_LABELS) as TaskStatus[]).map((s) => (
                    <SelectItem key={s} value={s}>
                      {STATUS_LABELS[s]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label>우선순위</Label>
              <Select
                value={form.priority}
                onValueChange={(v) => v && setForm((f) => ({ ...f, priority: v as TaskPriority }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(PRIORITY_LABELS) as TaskPriority[]).map((p) => (
                    <SelectItem key={p} value={p}>
                      {PRIORITY_LABELS[p]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>담당자 *</Label>
              <Select
                value={form.assignee}
                onValueChange={(v) => setForm((f) => ({ ...f, assignee: v ?? '' }))}
              >
                <SelectTrigger className={errors.assignee ? 'border-red-400' : ''}>
                  <SelectValue placeholder="선택" />
                </SelectTrigger>
                <SelectContent>
                  {TEAM_MEMBERS.map((m) => (
                    <SelectItem key={m.id} value={m.name}>
                      {m.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.assignee && <p className="text-xs text-red-500">{errors.assignee}</p>}
            </div>

            <div className="space-y-1">
              <Label htmlFor="dueDate">마감일</Label>
              <Input
                id="dueDate"
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm((f) => ({ ...f, dueDate: e.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="tags">태그 (쉼표로 구분)</Label>
            <Input
              id="tags"
              placeholder="예: 프론트엔드, 버그, UI"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>취소</Button>
          <Button onClick={handleSubmit}>{initialData ? '수정' : '추가'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
