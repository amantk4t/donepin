<script setup lang="ts">
import { ref, onMounted, onUnmounted, watchEffect } from "vue";
import { RouterView } from "vue-router";
import { getMeFn } from "@/api/authApi";
import useGroupApi from "@/api/group";
import { useRoute } from "vue-router";
import NavBar from "@/components/NavBar.vue";
import SideBar from "@/components/SideBar.vue";
import type { IUser } from "./api/types";
import { useAuthStore } from "./stores/authStore";

const store = useAuthStore();

const initials = ref("SS");
const userName = ref<IUser>();
const route = useRoute();
const showMainApp = ref(true);
const showMenu = ref(true);

const getInitials = (firstName: string, lastName: string) => {
  console.log("firstName", firstName);
  console.log("lastName", lastName);
  return firstName?.charAt(0) + lastName?.charAt(0);
};

const unsubscribe = watchEffect(() => {
  if (route.name === "login") {
    showMainApp.value = false;
  } else {
    showMainApp.value = true;
  }

  if (userName.value?.firstName) {
    console.log("Value changed");
    initials.value = getInitials(
      userName.value?.firstName,
      userName.value?.lastName
    );
  }
});

onMounted(async () => {
  console.log(await useGroupApi().getGroup());
  console.log(store.authUser);
  userName.value = (await getMeFn()).data;
  initials.value = getInitials(
    userName.value?.firstName,
    userName.value?.lastName
  );
  console.log(userName.value);
});

onUnmounted(() => {
  unsubscribe();
});
</script>

<template>
  <div id="app" class="flex">
    <SideBar
      :show-menu="showMenu"
      v-if="showMainApp"
      @close="showMenu = false"
    />
    <div class="flex-1">
      <NavBar
        :initials="initials"
        v-if="showMainApp"
        @open-menu="showMenu = true"
        :show-menu="showMenu"
      />
      <RouterView />
    </div>
  </div>
</template>

<style>
/* transition animation */
.slide-fade-enter-from {
  transform: translateY(-10px);
  opacity: 0;
  position: absolute;
}

.slide-fade-enter-active {
  transition: all 0.5s ease;
}

.slide-fade-leave-active {
  transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1) ease;
}

.slide-fade-leave-to {
  transform: translateY(-20px);
  position: absolute;
  opacity: 0;
}
</style>
