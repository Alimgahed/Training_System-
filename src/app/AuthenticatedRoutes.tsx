import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routes } from './router';

const router = createBrowserRouter(routes);

export default function AuthenticatedRoutes() {
  return <RouterProvider router={router} />;
}
