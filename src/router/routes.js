export default [
  {
    path: "/",
    children: [
      {
        path: "",
        component: () => import("@/views/index.vue"),
      },
      {
        path: "line",
        component: () => import("@/views/Line/index.vue"),
      },
      {
        path: "bar",
        component: () => import("@/views/Bar/index.vue"),
      },
      {
        path: "pie",
        component: () => import("@/views/Pie/index.vue"),
      },
      {
        path: "scatter",
        component: () => import("@/views/Scatter/index.vue"),
      },
      {
        path: "map",
        component: () => import("@/views/Map/index.vue"),
      },
      {
        path: "heatmap",
        component: () => import("@/views/Heatmap/index.vue"),
      },
      {
        path: "relation",
        component: () => import("@/views/Relation/index.vue"),
      },
      {
        path: "vulnerability",
        component: () => import("@/views/Vulnerability/index.vue"),
      },
      {
        path: "dashboard",
        component: () => import("@/views/Dashboard/index.vue"),
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    component: () => import("@/views/NotFound/index.vue"),
  },
];
