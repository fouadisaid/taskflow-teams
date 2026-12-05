import { useCallback, useEffect, useState } from 'react'
import type { MembershipWithProject } from '../api/types'
import { HttpError } from '../api/http'
import { getUserMemberships } from '../api/projectsApi'

export function useUserProjects(userId: number) {
  const [memberships, setMemberships] = useState<MembershipWithProject[]>([])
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
        setMemberships(await getUserMemberships(userId, controller.signal))
      } catch (err) {
        if (controller.signal.aborted) return
        setError(err instanceof HttpError ? err.message : 'Une erreur est survenue.')
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [userId, reloadKey])

  return { memberships, isLoading, error, reload }
}