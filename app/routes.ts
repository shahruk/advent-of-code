import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [index("routes/home.tsx"), route(":year/day/:day", "routes/day.tsx")] satisfies RouteConfig;
