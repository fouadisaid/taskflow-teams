import { Link } from 'react-router'
import type { Role } from '../api/types'
import { CURRENT_USER_ID } from '../app/currentUser'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useUserProjects } from '../hooks/useUserProjects'

const ROLE_LABELS: Record<Role, string> = {
  OWNER: 'Propriétaire',
  MEMBER: 'Membre',
}

function ProjectsPage() {
  const { memberships, isLoading, error, reload } = useUserProjects(CURRENT_USER_ID)
  useDocumentTitle('Mes projets · TaskFlow Teams')

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Mes projets</h2>

      {isLoading && <p className="text-gray-500">Chargement des projets…</p>}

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

      {!isLoading && !error && memberships.length === 0 && (
        <p className="italic text-gray-500">Aucun projet.</p>
      )}

      {!isLoading && !error && memberships.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2">
          {memberships.map((membership) => (
            <li key={membership.id}>
              <Link
                to={`/projects/${membership.projectId}`}
                className="block rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:border-blue-400"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-medium text-gray-900">{membership.project.name}</h3>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                    {ROLE_LABELS[membership.role]}
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-600">{membership.project.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ProjectsPage