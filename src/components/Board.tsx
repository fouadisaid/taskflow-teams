import {useState} from 'react'
import type { NewTask, TaskStatus } from '../api/types'
import Column from './Column'
import TaskCard from './TaskCard'
import { filterTasksByTitle } from '../utils/tasks'
import TaskForm from './TaskForm'
import TaskStats from './TaskStats'
import { useTasks } from '../hooks/useTasks'


const COLUMNS: { status: TaskStatus; title: string }[] = [
  { status: 'TODO', title: 'À faire' },
  { status: 'DOING', title: 'En cours' },
  { status: 'DONE', title: 'Terminé' },
]

function Board() {
  const { tasks, setTasks, isLoading, error, reload } = useTasks(1)
  const [query, setQuery] = useState('')

  function handleAddTask(newTask: NewTask) {
    setTasks((previous) => [
      {
        ...newTask,
        id: Math.max(0, ...previous.map((task) => task.id)) + 1,
        projectId: 1,
        status: 'TODO',
        assigneeId: null,
        createdAt: new Date().toISOString(),
      },
      ...previous,
    ])
  }

  const visibleTasks = filterTasksByTitle(tasks, query)

  //change le statut d'UNE tâche, sans modifier le tableau existant
  function handleStatusChange(id: number, status: TaskStatus) {
    setTasks((previous) =>
      previous.map((task) => (task.id === id ? { ...task, status } : task)),
    )
  }

  //retire une tâche en gardant toutes les autres
  function handleDeleteTask(id: number) {
    setTasks((previous) => previous.filter((task) => task.id !== id))
  }

  return (
    <div className="space-y-6">
      <TaskStats tasks={tasks} />
      <TaskForm onAddTask={handleAddTask} />

      <div>
        <label htmlFor="task-search" className="sr-only">
          Rechercher une tâche par titre
        </label>
        <input
          id="task-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher une tâche par titre…"
          className="w-full rounded border border-gray-300 bg-white px-3 py-2"
        />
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