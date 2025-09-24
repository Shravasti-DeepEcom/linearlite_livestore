export const sortingOptions = {
  priority: { name: 'Priority', shortcut: 'p', defaultDirection: 'desc' },
  status: { name: 'Status', shortcut: 's', defaultDirection: 'asc' },
  created_at: { name: 'Created', shortcut: 'c', defaultDirection: 'desc' },
  updated_at: { name: 'Updated', shortcut: 'u', defaultDirection: 'desc' },
}

export type SortingOption = keyof typeof sortingOptions

export type SortingDirection = 'asc' | 'desc'
