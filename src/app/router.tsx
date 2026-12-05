import { createBrowserRouter, Navigate } from 'react-router'
import AppLayout from './AppLayout'
import ProjectsPage from '../pages/ProjectsPage' 
import BoardPage from '../pages/BoardPage' 
import AboutPage from '../pages/AboutPage' 
import NotFoundPage from '../pages/NotFoundPage' 

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/projects" replace /> },
      { path: 'projects', element: <ProjectsPage/> },
      { path: 'projects/:projectId', element: <BoardPage/> },
      { path: 'about', element: <AboutPage/> },
      { path: '*', element: <NotFoundPage/> },
    ],
  },
])