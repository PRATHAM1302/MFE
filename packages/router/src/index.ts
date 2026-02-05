export interface RouteConfig {
  path: string;
  label: string;
  icon?: string;
  children?: RouteConfig[];
}

export const buildMenuFromRoutes = (routes: RouteConfig[]): RouteConfig[] => {
  return routes.filter((route) => route.label);
};

export const getBreadcrumbs = (routes: RouteConfig[], currentPath: string): RouteConfig[] => {
  const breadcrumbs: RouteConfig[] = [];
  
  const findPath = (routeList: RouteConfig[], path: string, parents: RouteConfig[] = []): boolean => {
    for (const route of routeList) {
      const currentParents = [...parents, route];
      if (route.path === path) {
        breadcrumbs.push(...currentParents);
        return true;
      }
      if (route.children && findPath(route.children, path, currentParents)) {
        return true;
      }
    }
    return false;
  };

  findPath(routes, currentPath);
  return breadcrumbs;
};
