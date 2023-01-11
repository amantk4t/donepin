<script setup lang="ts">
import { ref, onMounted, onUnmounted, watchEffect } from "vue";
import { RouterView } from "vue-router";
import { getMeFn } from "@/api/authApi";
import { getGroups, getGroupById } from "@/api/teamApi";
import { useRoute } from "vue-router";
import NavBar from "@/components/NavBar.vue";
import SideBar from "@/components/SideBar.vue";
import type { IUser } from "./api/types";

const initials = ref("SS");
const user = ref({} as IUser);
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
});

const getTeams = async () => {
  console.log("Fetching teams ...");
  // const teams = await getGroup(user.value);
  // const teams = await getGroups();
  const groups = await getGroupById(user.value);
  // console.log(teams);
  console.log(groups);
  console.log("Done Fetching teams!");
};

const getProfile = async () => {
  console.log("Fetching profile ...");
  user.value = (await getMeFn()).data;
  initials.value = getInitials(
    (await getMeFn()).data?.firstName,
    (await getMeFn()).data?.lastName
  );
  console.log("Done Fetching profile!");
};

onMounted(() => {
  getProfile();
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

*::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
  background-color: #f5f5f5;
}

*::-webkit-scrollbar {
  width: 5px;
  background-color: #f5f5f5;
}

*::-webkit-scrollbar-thumb {
  background-color: #00000066;
  border: 1px solid #555555aa;
  border-radius: 8px;
}
</style>
