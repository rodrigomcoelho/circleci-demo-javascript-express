import { Outlet, useRoutes } from 'react-router';
import { routeParams } from './modules/Post/routeParams';
import App from './modules/App/App';
import PostListPage from './modules/Post/pages/PostListPage/PostListPage';
import PostDetailPage from './modules/Post/pages/PostDetailPage/PostDetailPage';

export { routeParams };

const routes = [
  {
    path: '/',
    element: <App><Outlet /></App>,
    children: [
      { index: true, element: <PostListPage /> },
      { path: 'posts/:slugCuid', element: <PostDetailPage /> },
    ],
  },
];

export function AppRoutes() {
  return useRoutes(routes);
}

export default routes;
