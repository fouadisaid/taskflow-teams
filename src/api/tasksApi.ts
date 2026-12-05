import type { NewTask, Task, TaskStatus } from './types'
import { http } from './http'


export function getTasks(projectId: number, signal?: AbortSignal): Promise<Task[]> {
  return http<Task[]>(`/tasks?projectId=${projectId}&_sort=createdAt&_order=desc`, { signal })
}

export function createTask(projectId: number, newTask: NewTask): Promise<Task> {
  const body: Omit<Task, 'id'> = {
    ...newTask,
    projectId,
    status: 'TODO',
    assigneeId: null,
    createdAt: new Date().toISOString(),
  }
  return http<Task>('/tasks', { method: 'POST', body })
}

export function updateTaskStatus(id: number, status: TaskStatus): Promise<Task> {
  return http<Task>(`/tasks/${id}`, { method: 'PATCH', body: { status } })
}

export function deleteTask(id: number): Promise<void> {
  return http<void>(`/tasks/${id}`, { method: 'DELETE' })
}

export function getTask(id: number, signal?: AbortSignal): Promise<Task> {
  return http<Task>(`/tasks/${id}`, { signal })
}