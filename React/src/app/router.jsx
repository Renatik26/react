import { createBrowserRouter } from 'react-router-dom';
import { TodoPage } from '../pages/TodoPage';
import { NotFound } from '../pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <TodoPage />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);