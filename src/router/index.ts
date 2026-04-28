import { createRouter, createWebHashHistory } from "vue-router";
import { routes } from "./routes";
import { useAuthStore } from "@/stores/auth";

export function createAppRouter() {
  const router = createRouter({
    history: createWebHashHistory(),
    routes,
  });

  router.beforeEach((to) => {
    if (!to.meta.requiresAuth) return true;
    const auth = useAuthStore();
    if (!auth.isLogged) {
      return { name: "login" };
    }
    return true;
  });

  return router;
}
