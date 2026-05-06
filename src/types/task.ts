export type TaskStatus = 'todo' | 'in-progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: string;
  dueDate: string;
  createdAt: string;
  tags: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  avatar: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  { id: '1', name: '김민준', avatar: 'KM' },
  { id: '2', name: '이서연', avatar: 'LS' },
  { id: '3', name: '박지호', avatar: 'PJ' },
  { id: '4', name: '최유나', avatar: 'CY' },
  { id: '5', name: '정도현', avatar: 'JD' },
];

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: '할 일',
  'in-progress': '진행 중',
  done: '완료',
};

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: '낮음',
  medium: '보통',
  high: '높음',
};
