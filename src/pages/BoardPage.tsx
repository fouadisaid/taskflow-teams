import { Link } from 'react-router'
import Board from '../components/Board'

function BoardPage() {
  return (
    <div className="space-y-4">
      <Link to="/projects" className="text-sm text-blue-600 hover:underline">
        ← Retour aux projets
      </Link>
      <Board />
    </div>
  )
}

export default BoardPage