import { useCallback, useEffect, useState } from 'react'
import type { Project } from '../api/types'
import { HttpError } from '../api/http'
import { getProject } from '../api/projectsApi'

export function useProject(projectId: number) {
  const [project, setProject] = useState<Project | null>(null)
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
      setProject(null)
      try {
        setProject(await getProject(projectId, controller.signal))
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
  }, [projectId, reloadKey])

  return { project, isLoading, error, notFound, reload }
}