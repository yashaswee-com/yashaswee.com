import { protectedRoutes, routes } from "@/lib/config";

export function isRouteEnabled(pathname: string): boolean {
  if (pathname in routes) {
    return routes[pathname as keyof typeof routes];
  }

  return true;
}

export function isRouteProtected(pathname: string): boolean {
  return Boolean(protectedRoutes[pathname as keyof typeof protectedRoutes]);
}
