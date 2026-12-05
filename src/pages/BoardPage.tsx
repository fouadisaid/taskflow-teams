import { Link, Outlet, useParams } from 'react-router'
import Board from '../components/Board'
import NotFoundPage from './NotFoundPage' 
import { useProject } from '../hooks/useProject' 
import { parsePositiveInt } from '../utils/ids' 

interface ProjectBoardProps {
  projectId: number
}

function ProjectBoard({ projectId }: ProjectBoardProps) {
  const { project, isLoading, error, notFound, reload } = useProject(projectId)

  if (notFound) return <NotFoundPage />

  return (
    <div className="space-y-4">
      <Link to="/projects" className="text-sm text-blue-600 hover:underline">
        ← Retour aux projets
      </Link>

      {isLoading && <p className="text-gray-500">Chargement du projet…</p>}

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

      {project && (
        <>
          <h2 className="text-xl font-semibold text-gray-900">{project.name}</h2>
          <Outlet/>
          <Board key={projectId} projectId={projectId} />
        </>
      )}    
    </div>
  )
}

function BoardPage() {
  const { projectId } = useParams()
  const id = parsePositiveInt(projectId)

  if (id === null) return <NotFoundPage />
  return <ProjectBoard projectId={id} />
}

export default BoardPage