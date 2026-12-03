import { createBrowserRouter } from 'react-router';
import { MainLayout } from './components/MainLayout/MainLayout.jsx';
import { HomePage } from './pages/HomePage/HomePage.jsx';
import { FilmPage } from './pages/FilmPage/FilmPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'film/:id', element: <FilmPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);