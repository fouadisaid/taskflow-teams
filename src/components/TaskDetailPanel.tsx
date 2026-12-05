import { Link, useLocation, useParams } from 'react-router'
import type { TaskStatus } from '../api/types'
import { useTaskDetail } from '../hooks/useTaskDetail'
import { parsePositiveInt } from '../utils/ids'
import { isOverdue } from '../utils/tasks'
import PriorityBadge from './PriorityBadge'

const PANEL_CLASS = 'rounded-lg border border-blue-200 bg-white p-4 shadow-sm'

const STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: 'À faire',
  DOING: 'En cours',
  DONE: 'Terminé',
}

interface TaskDetailProps {
  projectId: number
  taskId: number
}

function TaskDetail({ projectId, taskId }: TaskDetailProps) {
  const { task, comments, isLoading, error, notFound, reload } = useTaskDetail(taskId)
  const { search } = useLocation()

  const closeLink = (
    <Link to={{ pathname: '..', search }} className="text-sm text-blue-600 hover:underline">
      Fermer
    </Link>
  )

  if (isLoading) {
    return (
      <aside className={PANEL_CLASS}>
        <p className="text-gray-500">Chargement de la tâche…</p>
      </aside>
    )
  }

  if (error) {
    return (
      <aside className={PANEL_CLASS}>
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
        <div className="mt-3">{closeLink}</div>
      </aside>
    )
  }

  if (notFound || task === null || task.projectId !== projectId) {
    return (
      <aside className={PANEL_CLASS}>
        <p className="text-gray-700">Tâche introuvable.</p>
        <div className="mt-3">{closeLink}</div>
      </aside>
    )
  }

  const overdue = isOverdue(task)

  return (
    <aside aria-label="Détail de la tâche" className={PANEL_CLASS}>
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
        {closeLink}
      </div>

      <p className="mt-2 text-sm text-gray-700">{task.description}</p>

      <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
        <div>
          <dt className="text-gray-500">Priorité</dt>
          <dd>
            <PriorityBadge priority={task.priority} />
          </dd>
        </div>
        <div>
          <dt className="text-gray-500">Statut</dt>
          <dd className="text-gray-900">{STATUS_LABELS[task.status]}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Échéance</dt>
          <dd className="flex items-center gap-2 text-gray-900">
            {task.dueDate === null
              ? 'Aucune'
              : new Date(`${task.dueDate}T00:00:00`).toLocaleDateString('fr-FR')}
            {overdue && (
              <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-medium text-white">
                En retard
              </span>
            )}
          </dd>
        </div>
      </dl>

      <h4 className="mt-4 font-semibold text-gray-800">Commentaires ({comments.length})</h4>

      {comments.length === 0 ? (
        <p className="mt-1 text-sm italic text-gray-500">Aucun commentaire.</p>
      ) : (
        <ul className="mt-2 space-y-2">
          {comments.map((comment) => (
            <li key={comment.id} className="rounded bg-gray-50 p-2 text-sm">
              <p className="text-gray-500">
                <span className="font-medium text-gray-800">{comment.user.name}</span>
                {' · '}
                {new Date(comment.createdAt).toLocaleString('fr-FR')}
              </p>
              <p className="mt-1 text-gray-700">{comment.body}</p>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

function TaskDetailPanel() {
  const params = useParams()
  const projectId = parsePositiveInt(params.projectId)
  const taskId = parsePositiveInt(params.taskId)

  if (projectId === null || taskId === null) {
    return (
      <aside className={PANEL_CLASS}>
        <p className="text-gray-700">Tâche introuvable.</p>
      </aside>
    )
  }

  return <TaskDetail projectId={projectId} taskId={taskId} />
}

export default TaskDetailPanel