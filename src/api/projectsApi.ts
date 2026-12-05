import type { MembershipWithProject } from './types'
import { http } from './http'

export function getUserMemberships(
  userId: number,
  signal?: AbortSignal,
): Promise<MembershipWithProject[]> {
  return http<MembershipWithProject[]>(`/memberships?userId=${userId}&_expand=project`, {
    signal,
  })
}