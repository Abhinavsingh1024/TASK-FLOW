import type { Task } from '../types/task';

const BASE_TIMESTAMP = 1766930000000;

export const DEFAULT_TASKS: Task[] = [
  {
    id: 'seed-task-1',
    title: 'Finalize Q1 product roadmap priorities',
    completed: false,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 10,
  },
  {
    id: 'seed-task-2',
    title: 'Review pull requests for authentication refactor',
    completed: false,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 25,
  },
  {
    id: 'seed-task-3',
    title: 'Prepare sprint demo slides for stakeholders',
    completed: false,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 40,
  },
  {
    id: 'seed-task-4',
    title: 'Audit keyboard accessibility on dashboard filters',
    completed: false,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 55,
  },
  {
    id: 'seed-task-5',
    title: 'Update API error handling documentation',
    completed: false,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 70,
  },
  {
    id: 'seed-task-6',
    title: 'Schedule 1:1 sync with design team lead',
    completed: false,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 90,
  },
  {
    id: 'seed-task-7',
    title: 'Verify mobile responsive layout on 375px viewport',
    completed: false,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 120,
  },
  {
    id: 'seed-task-8',
    title: 'Clean up deprecated feature flags from config',
    completed: false,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 150,
  },
  {
    id: 'seed-task-9',
    title: 'Draft release notes for v2.4 deployment',
    completed: false,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 180,
  },
  {
    id: 'seed-task-10',
    title: 'Benchmark Lighthouse performance on production bundle',
    completed: false,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 210,
  },
  {
    id: 'seed-task-11',
    title: 'Set up automated staging smoke tests',
    completed: true,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 240,
  },
  {
    id: 'seed-task-12',
    title: 'Triage incoming customer feedback tickets',
    completed: true,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 270,
  },
  {
    id: 'seed-task-13',
    title: 'Sync database backup retention policy with DevOps',
    completed: true,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 300,
  },
  {
    id: 'seed-task-14',
    title: 'Archive completed December sprint board items',
    completed: true,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 330,
  },
  {
    id: 'seed-task-15',
    title: 'Confirm team holiday on-call rotation schedule',
    completed: true,
    createdAt: BASE_TIMESTAMP - 1000 * 60 * 360,
  },
];
