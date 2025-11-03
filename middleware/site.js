import { useAuthStore } from "../stores/auth";
import { useGlobalStore } from "../stores/global";
export default defineNuxtRouteMiddleware((to, from) => {
  if (process.server) return;
  if (useAuthStore().isLoggedIn == true) {
    if (to.path.includes("/auth")) {
      return navigateTo("/");
    }
    return;
  } else if (useAuthStore().isLoggedIn == false) {
    if (
      to.path.startsWith("/profile") ||
      to.path.startsWith("/settings") ||
      to.path.startsWith("/notifications") ||
      to.path.startsWith("/orders") ||
      to.path.startsWith("/provider") ||
      to.path.startsWith("/profile") ||
      to.path.startsWith("/change_phone")
    ) {
      return navigateTo("/");
    }
  }
  if (useGlobalStore().route == "") {
    if (to.path.startsWith("/thank_you")) {
      return navigateTo("/");
    }
  }
});
