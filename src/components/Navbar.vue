<template>
  <nav v-if="user">
    <div>
      <p>Hi {{ user.displayName }}</p>
      <p class="email">Logged in as {{ user.email }}</p>
    </div>
    <button @click="logoutUser">Logout</button>
  </nav>
</template>

<script>
import getUser from "@/composable/getUser";
import useLogout from "@/composable/useLogout";
import { useRouter } from "vue-router";

export default {
  setup() {
    let router = useRouter();
    let { logout, error } = useLogout();
    let logoutUser = async () => {
      await logout();
     router.push("/")
    };
    let { user } = getUser();

    return { logoutUser, error, user };
  },
};
</script>

<style>
nav {
  padding: 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
nav p {
  margin: 2px auto;
  font-size: 16px;
  color: #444;
}
nav p.email {
  font-size: 14px;
  color: #999;
}
</style>
