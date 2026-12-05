import { useDocumentTitle } from '../hooks/useDocumentTitle'

function AboutPage() {
  useDocumentTitle('À propos · TaskFlow Teams')

  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold text-gray-900">À propos</h2>
      <p className="text-gray-700">
        TaskFlow Teams est un projet construit en React 19 et TypeScript, dans le cadre
        du projet fil rouge du module React (DITI4, ISI).
      </p>
    </section>
  )
}

export default AboutPage