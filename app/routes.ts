import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  index('pages/home/home.tsx'),
  route('about', 'pages/about/about.tsx'),
  route('work', 'pages/work/work.tsx'),
  route('projects', 'pages/projects/projects.tsx'),
  route('*', 'pages/not-found/not-found.tsx'),
] satisfies RouteConfig;
