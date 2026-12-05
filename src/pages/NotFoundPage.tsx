import { Link } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function NotFoundPage() {
  useDocumentTitle('Page introuvable · TaskFlow Teams')

  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold text-gray-900">Page introuvable</h2>
      <p className="text-gray-700">Cette page n'existe pas.</p>
      <Link to="/projects" className="text-blue-600 hover:underline">
        Retour aux projets
      </Link>
    </section>
  )
}

export default NotFoundPage