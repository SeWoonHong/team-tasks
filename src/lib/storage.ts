import { Task } from '@/types/task';

const STORAGE_KEY = 'team-tasks';

const SAMPLE_TASKS: Task[] = [
  {
    id: '1',
    title: '메인 페이지 UI 개선',
    description: '사용자 피드백을 반영하여 메인 페이지 레이아웃을 개선합니다.',
    status: 'in-progress',
    priority: 'high',
    assignee: '김민준',
    dueDate: '2026-05-15',
    createdAt: '2026-05-01T09:00:00.000Z',
    tags: ['디자인', '프론트엔드'],
  },
  {
    id: '2',
    title: 'API 응답 캐싱 구현',
    description: 'Redis를 활용하여 자주 요청되는 API 응답을 캐싱합니다.',
    status: 'todo',
    priority: 'medium',
    assignee: '이서연',
    dueDate: '2026-05-20',
    createdAt: '2026-05-02T10:00:00.000Z',
    tags: ['백엔드', '성능'],
  },
  {
    id: '3',
    title: '단위 테스트 작성',
    description: '핵심 비즈니스 로직에 대한 단위 테스트를 작성합니다.',
    status: 'todo',
    priority: 'medium',
    assignee: '박지호',
    dueDate: '2026-05-25',
    createdAt: '2026-05-03T11:00:00.000Z',
    tags: ['테스트', 'QA'],
  },
  {
    id: '4',
    title: '배포 파이프라인 설정',
    description: 'GitHub Actions를 이용한 CI/CD 파이프라인을 구성합니다.',
    status: 'done',
    priority: 'high',
    assignee: '최유나',
    dueDate: '2026-05-10',
    createdAt: '2026-04-28T08:00:00.000Z',
    tags: ['DevOps', '인프라'],
  },
  {
    id: '5',
    title: '모바일 반응형 수정',
    description: '모바일 환경에서 깨지는 레이아웃 이슈를 수정합니다.',
    status: 'in-progress',
    priority: 'low',
    assignee: '정도현',
    dueDate: '2026-05-18',
    createdAt: '2026-05-04T14:00:00.000Z',
    tags: ['디자인', '버그'],
  },
];

export function getTasks(): Task[] {
  if (typeof window === 'undefined') return SAMPLE_TASKS;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_TASKS));
      return SAMPLE_TASKS;
    }
    return JSON.parse(stored);
  } catch {
    return SAMPLE_TASKS;
  }
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
