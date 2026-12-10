import { lazy } from 'react';
import { createBrowserRouter, RouterProvider, type RouteObject } from 'react-router';
import { Layout } from './components/layout/Layout';
import Home from './pages/Home';

// Home is bundled eagerly for the fastest first paint; other pages load on demand.
const About = lazy(() => import('./pages/About'));
const Education = lazy(() => import('./pages/Education'));
const ClinicalExperience = lazy(() => import('./pages/ClinicalExperience'));
const Community = lazy(() => import('./pages/Community'));
const BeyondAcademics = lazy(() => import('./pages/BeyondAcademics'));
const Aspirations = lazy(() => import('./pages/Aspirations'));
const Consultation = lazy(() => import('./pages/Consultation'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'education', element: <Education /> },
      { path: 'clinical-experience', element: <ClinicalExperience /> },
      { path: 'community', element: <Community /> },
      { path: 'beyond-academics', element: <BeyondAcademics /> },
      { path: 'aspirations', element: <Aspirations /> },
      { path: 'consultation', element: <Consultation /> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];

const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL });

export function App() {
  return <RouterProvider router={router} />;
}
