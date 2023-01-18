<script setup lang="ts">
import { ref, onUnmounted, watchEffect } from "vue";
import { RouterView } from "vue-router";
import { useRoute } from "vue-router";
import NavBar from "@/components/NavBar.vue";
import SideBar from "@/components/SideBar.vue";

const route = useRoute();
const showMainApp = ref(true);
const showMenu = ref(true);

const unsubscribe = watchEffect(() => {
  if (route.meta.middleware) {
    showMainApp.value = true;
  } else {
    showMainApp.value = false;
  }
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
    <div class="flex-1 max-h-screen overflow-y-auto">
      <NavBar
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
  height: 5px;
  background-color: #f5f5f5;
}

*::-webkit-scrollbar-thumb {
  background-color: #00000066;
  border: 1px solid #555555aa;
  border-radius: 8px;
}

.slide-up-enter-active,
.slide-up-leave-active {
  @apply duration-500 ease-in-out transform transition;
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  @apply translate-y-full;
}

.slide-up-leave-from,
.slide-enter-to {
  @apply translate-y-0 absolute;
}
</style>
