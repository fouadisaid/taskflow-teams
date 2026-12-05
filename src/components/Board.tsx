import {useState} from 'react'
import type { NewTask, TaskStatus } from '../api/types'
import { HttpError } from '../api/http'
import Column from './Column'
import TaskCard from './TaskCard'
import { filterTasksByStatus, filterTasksByTitle, parseTaskStatus } from '../utils/tasks'
import { createTask, deleteTask, updateTaskStatus } from '../api/tasksApi'
import TaskForm from './TaskForm'
import TaskStats from './TaskStats'
import { useTasks } from '../hooks/useTasks'
import { useDebounce } from '../hooks/useDebounce'
import { useDocumentTitle } from '../hooks/useDocumentTitle' 
import { useSearchParams } from 'react-router'


const COLUMNS: { status: TaskStatus; title: string }[] = [
  { status: 'TODO', title: 'À faire' },
  { status: 'DOING', title: 'En cours' },
  { status: 'DONE', title: 'Terminé' },
]

interface BoardProps {
  projectId: number
}

function Board({ projectId }: BoardProps) {
  const { tasks, isLoading, error, reload } = useTasks(projectId)
  const [searchParams, setSearchParams] = useSearchParams()
  const statusFilter = parseTaskStatus(searchParams.get('status'))
  const [query, setQuery] = useState(searchParams.get('q') ??'')
  const debouncedQuery = useDebounce(query, 300)
  const [actionError, setActionError] = useState<string | null>(null)

  useDocumentTitle(`TaskFlow Teams · ${tasks.length} tâches`)

  async function runAction(action: () => Promise<unknown>) {
    setActionError(null)
    try {
      await action()
      reload()
    } catch (err) {
      setActionError(err instanceof HttpError ? err.message : 'Une erreur est survenue.')
    }
  }

  function updateSearchParam(key: 'status' | 'q', value: string) {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        if (value === '') next.delete(key)
        else next.set(key, value)
        return next
      },
      { replace: true },
    )
  }

  function handleQueryChange(value: string) {
    setQuery(value)
    updateSearchParam('q', value)
  }

  function handleStatusFilterChange(value: string) {
    updateSearchParam('status', parseTaskStatus(value) ?? '')
  }

  function handleAddTask(newTask: NewTask) {
   return runAction(() => createTask(projectId, newTask))
  }

  function handleStatusChange(id: number, status: TaskStatus) {
    return runAction(() => updateTaskStatus(id, status))
  }

  function handleDeleteTask(id: number) {
    return runAction(() => deleteTask(id))
  }

  const visibleTasks = filterTasksByStatus(
    filterTasksByTitle(tasks, debouncedQuery),
    statusFilter,
  )
  
  return (
    <div className="space-y-6"> 
      <TaskStats tasks={tasks} /> 
      <TaskForm onAddTask={handleAddTask} /> 
      <div className="flex gap-3">
        <div className="flex-1">
          <label htmlFor="task-search" className="sr-only">
            Rechercher une tâche par titre
          </label>
          <input
            id="task-search"
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)} 
            placeholder="Rechercher une tâche par titre…"
            className="w-full rounded border border-gray-300 bg-white px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="status-filter" className="sr-only">
            Filtrer par statut
          </label>
          <select
            id="status-filter"
            value={statusFilter ?? ''}
            onChange={(e) => handleStatusFilterChange(e.target.value)}
            className="rounded border border-gray-300 bg-white px-3 py-2"
          >
            <option value="">Tous les statuts</option>
            {COLUMNS.map(({ status, title }) => (
              <option key={status} value={status}>
                {title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading && <p className="text-gray-500">Chargement des tâches…</p>}
      {error && (
        <div role="alert" className="rounded border border-red-300 bg-red-50 p-3 text-red-700">
          <p>{error}</p>
          <button
            type="button"
            onClick={reload}
            className="mt-2 rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
          >
            Réessayer
          </button>
        </div>
      )}
      {actionError && (
        <p role="alert" className="rounded border border-red-300 bg-red-50 p-3 text-red-700">
          {actionError}
        </p>
      )}

      {!isLoading && !error && (
        <div className="grid gap-4 md:grid-cols-3">
          {COLUMNS.map(({ status, title }) => {
            const columnTasks = visibleTasks.filter((task) => task.status === status)

            return (
              <Column key={status} title={title} count={columnTasks.length}>
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </Column>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Board