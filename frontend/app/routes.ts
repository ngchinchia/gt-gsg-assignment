import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  layout("layouts/shared-layout.tsx", [
    index("routes/classes.tsx"),
    route("teachers", "routes/teachers.tsx"),
  ]),
] satisfies RouteConfig;
