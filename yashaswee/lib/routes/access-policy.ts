import { protectedRoutes, routes } from "@/lib/config";

const DYNAMIC_ROUTE_PREFIXES = ["/blog", "/work", "/projects"] as const;

export function isRouteEnabled(pathname: string): boolean {
  if (pathname in routes) {
    return routes[pathname as keyof typeof routes];
  }

  return DYNAMIC_ROUTE_PREFIXES.some(
    (prefix) =>
      pathname.startsWith(prefix) &&
      Boolean(routes[prefix as keyof typeof routes])
  );
}

export function isRouteProtected(pathname: string): boolean {
  return Boolean(protectedRoutes[pathname as keyof typeof protectedRoutes]);
}
