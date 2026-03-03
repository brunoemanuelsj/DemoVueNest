export interface BoardColumn {
  id: string
  title: string
  position: number
  color?: string
}

export type Priority = 'Baixa' | 'Media' | 'Alta'

export interface BoardCard {
  id: string
  columnId: string
  title: string
  description: string | null
  position: number
  createdBy: string
  priority?: Priority
  dueDate?: string
}

export interface BoardFilters {
  priority: Priority | null
  dueDateFrom: string | null
  dueDateTo: string | null
}
