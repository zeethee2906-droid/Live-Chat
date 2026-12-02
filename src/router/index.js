import { auth } from "@/firebase/config";
import Chatroom from "@/views/Chatroom.vue";
import Welcome from "@/views/Welcome.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "welcome",
    component: Welcome,
    beforeEnter(to, from, next) {
      let user = auth.currentUser;
      if (!user) {
        next();
      } else {
        next({ name: "chatroom" });
      }
    },
  },
  {
    path: "/chatroom",
    name: "chatroom",
    component: Chatroom,
    beforeEnter(to, from, next) {
      let user = auth.currentUser;
      if (user) {
        next();
      } else {
        next({ name: "welcome" });
      }
    },
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
