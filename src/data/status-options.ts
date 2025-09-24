import { IconName } from '@/components/icons'

export type StatusId = 'backlog' | 'todo' | 'in_progress' | 'done' | 'canceled'

export type StatusDetails = {
  name: string
  id: StatusId
  icon: IconName
  style: string
  shortcut: string
}

export const statusOptions: StatusDetails[] = [
  {
    name: 'To Be Raised',
    id: 'backlog',
    icon: 'backlog',
    style: 'text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-200',
    shortcut: '1',
  },
  {
    name: 'Raised and Open',
    id: 'todo',
    icon: 'todo',
    style: 'text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-200',
    shortcut: '2',
  },
  {
    name: 'Pending Response',
    id: 'in_progress',
    icon: 'in-progress',
    style: 'text-yellow-500 group-hover:text-yellow-700 dark:text-yellow-400 dark:group-hover:text-yellow-300',
    shortcut: '3',
  },
  {
    name: 'Resolved',
    id: 'done',
    icon: 'done',
    style: 'text-indigo-500 group-hover:text-indigo-700 dark:text-indigo-400 dark:group-hover:text-indigo-300',
    shortcut: '4',
  },
  /*   {
    name: 'UnResolved',
    id: 'done',
    icon: 'done',
    style: 'text-indigo-500 group-hover:text-indigo-700 dark:text-indigo-400 dark:group-hover:text-indigo-300',
    shortcut: '4',
  }, */
  {
    name: 'Closed',
    id: 'canceled',
    icon: 'canceled',
    style: 'text-neutral-500 group-hover:text-neutral-700 dark:text-neutral-300 dark:group-hover:text-neutral-200',
    shortcut: '5',
  },
]
