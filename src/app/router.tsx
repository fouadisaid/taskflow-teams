import { createBrowserRouter, Navigate } from 'react-router'
import AppLayout from './AppLayout'
import Board from '../components/Board'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/projects" replace /> },
      { path: 'projects', element: <p>Liste des projets (provisoire)</p> },
      { path: 'projects/:projectId', element: <Board /> },
      { path: 'about', element: <p>À propos (provisoire)</p> },
      { path: '*', element: <p>Page introuvable (provisoire)</p> },
    ],
  },
])