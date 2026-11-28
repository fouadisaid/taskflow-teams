import { useCallback, useEffect, useState } from 'react'
import type { Task } from '../api/types'
import { HttpError } from '../api/http'
import { getTasks } from '../api/tasksApi'

export function useTasks(projectId: number) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setIsLoading(true)
      setError(null)
      try {
        setTasks(await getTasks(projectId, controller.signal))
      } catch (err) {
        if (controller.signal.aborted) return
        setError(err instanceof HttpError ? err.message : 'Une erreur est survenue.')
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [projectId, reloadKey])

  return { tasks, setTasks, isLoading, error, reload }
}