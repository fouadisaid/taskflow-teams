import { useCallback, useEffect, useState } from 'react'
import type { CommentWithUser, Task } from '../api/types'
import { HttpError } from '../api/http'
import { getComments } from '../api/commentsApi'
import { getTask } from '../api/tasksApi'

export function useTaskDetail(taskId: number) {
  const [task, setTask] = useState<Task | null>(null)
  const [comments, setComments] = useState<CommentWithUser[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setIsLoading(true)
      setError(null)
      setNotFound(false)
      setTask(null)
      setComments([])
      try {
        const [loadedTask, loadedComments] = await Promise.all([
          getTask(taskId, controller.signal),
          getComments(taskId, controller.signal),
        ])
        setTask(loadedTask)
        setComments(loadedComments)
      } catch (err) {
        if (controller.signal.aborted) return
        if (err instanceof HttpError && err.status === 404) {
          setNotFound(true)
        } else {
          setError(err instanceof HttpError ? err.message : 'Une erreur est survenue.')
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [taskId, reloadKey])

  return { task, comments, isLoading, error, notFound, reload }
}