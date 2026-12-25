import {DemoRoute} from '@demo/routes';

const PAGES = Object.values(DemoRoute);

export function markdownRoute(route: string): string {
    return PAGES.find((page) => route.startsWith(`${page}/`)) ?? route;
}
