<template>
  <div class="bg-white flex items-center pb-2 place-content-between pt-3 px-5">
    <div class="flex items-center gap-4">
      <button v-if="!showMenu" @click="openMenu">
        <img src="@/assets/images/icon-burger-menu.svg" alt="menu-icon" />
      </button>
      <div class="flex gap-2">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="24" height="24" rx="5" fill="#91C959" />
          <path
            d="M16.7363 10.9649C17.8373 10.8102 18.685 9.86628 18.6873 8.72267C18.6873 7.59563 17.8657 6.66117 16.7884 6.48438"
            stroke="white"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M18.1895 13.6133C19.2557 13.7727 20 14.146 20 14.9155C20 15.4451 19.6496 15.7892 19.0829 16.0055"
            stroke="white"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M12 13.9375C9.46335 13.9375 7.29688 14.3219 7.29688 15.8569C7.29688 17.3912 9.44993 17.7866 12 17.7866C14.5366 17.7866 16.7023 17.4062 16.7023 15.8704C16.7023 14.3345 14.55 13.9375 12 13.9375Z"
            stroke="white"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M12.0005 11.747C13.665 11.747 15.0146 10.3982 15.0146 8.73287C15.0146 7.06836 13.665 5.71875 12.0005 5.71875C10.336 5.71875 8.98635 7.06836 8.98635 8.73287C8.98004 10.3919 10.3194 11.7415 11.9784 11.747H12.0005Z"
            stroke="white"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M7.26351 10.9649C6.16173 10.8102 5.31487 9.86628 5.3125 8.72267C5.3125 7.59563 6.1341 6.66117 7.21142 6.48438"
            stroke="white"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M5.81052 13.6133C4.74426 13.7727 4 14.146 4 14.9155C4 15.4451 4.35042 15.7892 4.9171 16.0055"
            stroke="white"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          /></svg
        ><span class="text-header-2">{{
          route.meta.group ? route.meta.group : route.name
        }}</span>
      </div>
    </div>
    <div class="flex gap-5 items-center">
      <div class="hidden mt-1 relative md:block" id="add">
        <button @click="showProject" class="focus:outline-none relative">
          <img src="@/assets/images/icon-header-add.svg" />
        </button>
        <div
          v-show="projectToggle"
          @click="projectToggle = false"
          class="fixed inset-0 h-full w-full z-10"
        ></div>
        <div
          v-show="projectToggle"
          class="absolute bg-white dp-shadow mt-2 overflow-hidden right-0 rounded-md w-64 z-20"
        >
          <div>
            <a
              href="#"
              class="border-b border-gray-100 duration-200 flex hover:bg-DPGREY-50 hover:bg-opacity-20 items-center px-4 py-3 transform transition-colors"
            >
              <img
                src="@/assets/images/icon-header-add.svg"
                style="width: 14px; height: 14px"
              />
              <p class="mx-2 text-default-light">Mark Attendance</p> </a
            ><a
              href="#"
              class="border-b border-gray-100 duration-200 flex hover:bg-DPGREY-50 hover:bg-opacity-20 items-center px-4 py-3 transform transition-colors"
            >
              <img
                src="@/assets/images/icon-header-add.svg"
                style="width: 14px; height: 14px"
              />
              <p class="mx-2 text-default-light">Add new Task</p> </a
            ><a
              href="#"
              class="border-b border-gray-100 duration-200 flex hover:bg-DPGREY-50 hover:bg-opacity-20 items-center px-4 py-3 transform transition-colors"
            >
              <img
                src="@/assets/images/icon-header-add.svg"
                style="width: 14px; height: 14px"
              />
              <p class="mx-2 text-default-light">Add new Project</p>
            </a>
          </div>
        </div>
      </div>
      <div class="button-top-menu-clock">
        <img src="@/assets/images/icon-header-clock.svg" class="h-4 w-4" /><span
          >12h 12m</span
        >
      </div>
      <div class="hidden mt-1 relative md:block" id="notification">
        <button @click="showNotification" class="focus:outline-none relative">
          <img src="@/assets/images/icon-header-notification.svg" />
        </button>
        <div
          v-show="notificationToggle"
          @click="notificationToggle = false"
          class="fixed inset-0 h-full w-full z-10"
        ></div>
        <div
          v-show="notificationToggle"
          class="absolute bg-white dp-shadow mt-2 overflow-hidden right-0 rounded-md w-80 z-20"
        >
          <div>
            <div
              class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
            >
              <span href="#" class="text-default"
                >Sara Salah added a new comment.</span
              >
              <div class="flex justify-between w-full">
                <span href="#" class="text-small">Magica School Project</span
                ><span href="#" class="text-small">3m ago</span>
              </div>
            </div>
            <div
              class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
            >
              <span href="#" class="text-default"
                >You have been added to a project.</span
              >
              <div class="flex justify-between w-full">
                <span href="#" class="text-small">Magica School Project</span
                ><span href="#" class="text-small">3m ago</span>
              </div>
            </div>
            <div
              class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
            >
              <span href="#" class="text-default-light"
                >You have been added to a new team.</span
              >
              <div class="flex justify-between w-full">
                <span href="#" class="text-small">Magica School Project</span
                ><span href="#" class="text-small">3m ago</span>
              </div>
            </div>
            <div
              class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
            >
              <span href="#" class="text-default-light"
                >Mark Boss replied to your comment.</span
              >
              <div class="flex justify-between w-full">
                <span href="#" class="text-small">Magica School Project</span
                ><span href="#" class="text-small">3m ago</span>
              </div>
            </div>
            <div
              class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
            >
              <span href="#" class="text-default-light"
                >Your absence request has been approved.</span
              >
              <div class="flex justify-between w-full">
                <span href="#" class="text-small">Absence</span
                ><span href="#" class="text-small">3m ago</span>
              </div>
            </div>
            <div
              class="border-b border-gray-100 duration-200 flex flex-col gap-1 hover:bg-DPGREY-50 hover:bg-opacity-20 items-start px-4 py-3 transform transition-colors"
            >
              <span href="#" class="text-default-light"
                >Your attendance change has been declined.</span
              >
              <div class="flex justify-between w-full">
                <span href="#" class="text-small">Attendance</span
                ><span href="#" class="text-small">3m ago</span>
              </div>
            </div>
          </div>
          <a
            href="#"
            class="bg-DPGREEN-500 block hover:bg-DPGREEN-400 py-2 text-center text-white"
            >See all notifications</a
          >
        </div>
      </div>
      <div class="hidden mt-1 relative md:block" id="search">
        <button @click="showSearch" class="focus:outline-none relative">
          <img src="@/assets/images/icon-header-search.svg" class="my-1" />
        </button>
        <div
          v-show="searchToggle"
          @click="searchToggle = false"
          class="fixed inset-0 h-full w-full z-10"
        ></div>
        <div
          v-show="searchToggle"
          class="absolute bg-white mt-2 overflow-hidden pr-3 right-0 rounded-md w-96 z-20"
        >
          <div class="relative">
            <span class="absolute flex inset-y-0 items-center left-0 pl-1">
              <button
                type="submit"
                class="p-1 focus:outline-none focus:shadow-outline"
              >
                <svg
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  viewBox="0 0 24 24"
                  class="h-6 text-DPGREY-200 w-4"
                >
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </button>
            </span>
            <input
              type="search"
              name="search"
              class="border-0 dp-shadow focus:ring-DPGREEN-500 pl-8 py-2 rounded-md text-DPGREY-500 text-sm w-full"
              placeholder="Search for projects, tasks, members, clients..."
              autocomplete="off"
            />
          </div>
        </div>
      </div>
      <div class="hidden mt-1 relative md:block" id="help">
        <button @click="showFAQ" class="focus:outline-none relative">
          <img src="@/assets/images/icon-header-help.svg" class="my-1" />
        </button>
        <div
          v-show="faqToggle"
          @click="faqToggle = false"
          class="fixed inset-0 h-full w-full z-10"
        ></div>
        <div
          v-show="faqToggle"
          class="absolute bg-white dp-shadow mt-2 overflow-hidden right-0 rounded-md w-32 z-20"
        >
          <div>
            <a
              href="#"
              class="border-b border-gray-100 duration-200 flex hover:bg-DPGREY-50 hover:bg-opacity-20 items-center px-4 py-3 transform transition-colors"
            >
              <p class="text-default-light">FAQ</p> </a
            ><a
              href="#"
              class="border-b border-gray-100 duration-200 flex hover:bg-DPGREY-50 hover:bg-opacity-20 items-center px-4 py-3 transform transition-colors"
            >
              <p class="text-default-light">Tutorials</p> </a
            ><a
              href="#"
              class="border-b border-gray-100 duration-200 flex hover:bg-DPGREY-50 hover:bg-opacity-20 items-center px-4 py-3 transform transition-colors"
            >
              <p class="text-default-light">Support</p>
            </a>
          </div>
        </div>
      </div>
      <div class="hidden mt-1 relative md:block" id="profile">
        <div @click="showProfile" class="avatar">
          <span>{{ initials }}</span>
          <div class="avatar-status-online"></div>
        </div>
        <div
          v-show="profileToggle"
          @click="profileToggle = false"
          class="fixed inset-0 h-full w-full z-10"
        ></div>
        <div
          v-show="profileToggle"
          class="absolute bg-white dp-shadow mt-2 overflow-hidden right-0 rounded-md w-56 z-20"
        >
          <div>
            <div class="flex items-center justify-between pt-3 px-4">
              <p class="text-default-semibold">Current Workspace</p>
              <img src="@/assets/images/icon-workspace-settings.svg" />
            </div>
            <a
              href="#"
              class="duration-200 flex hover:bg-DPGREY-50 hover:bg-opacity-20 items-center justify-between px-4 py-3 transform transition-colors"
            >
              <p class="font-medium text-default-light">Personal</p>
              <img src="@/assets/images/icon-check.svg" />
            </a>
            <a
              href="#"
              class="border-b border-gray-100 duration-200 flex hover:bg-DPGREY-50 hover:bg-opacity-20 items-center justify-between px-4 py-3 transform transition-colors"
            >
              <p class="text-default-light">Mola Company</p>
            </a>
            <div class="flex items-center justify-between pt-3 px-4">
              <p class="text-default-semibold">Current Plan</p>
              <img src="@/assets/images/icon-workspace-settings.svg" />
            </div>
            <a
              href="#"
              class="border-b border-gray-100 duration-200 flex hover:bg-DPGREY-50 hover:bg-opacity-20 items-center justify-between px-4 py-3 transform transition-colors"
            >
              <p class="text-default-light">Free Plan</p>
              <button
                class="bg-DPGREEN-500 bg-dplgreen-500 flex flex-row focus:outline-none items-center px-2 py-1 rounded-lg text-white text-xs"
              >
                Upgrade
              </button>
            </a>
            <a
              href="#"
              class="border-b border-gray-100 duration-200 flex hover:bg-DPGREY-50 hover:bg-opacity-20 items-center justify-between px-4 py-3 transform transition-colors"
            >
              <p class="text-default-light">Profile</p>
            </a>
            <a
              href="#"
              class="border-b border-gray-100 duration-200 flex hover:bg-DPGREY-50 hover:bg-opacity-20 items-center px-4 py-3 transform transition-colors"
            >
              <p class="text-default-light">Settings</p>
            </a>
          </div>
          <a
            href="#"
            @click="logout"
            class="bg-DPGREEN-500 block hover:bg-DPGREEN-400 px-4 py-2 text-left text-sm text-white"
            >Log Out</a
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watchEffect } from "vue";
import router from "@/router";
import { useRoute } from "vue-router";

const props = defineProps({
  initials: {
    type: String,
    default: "SP",
  },
  showMenu: {
    type: Boolean,
    default: false,
  },
});

const initials = ref(props.initials);
const route = useRoute();

const projectToggle = ref(false);
const notificationToggle = ref(false);
const searchToggle = ref(false);
const faqToggle = ref(false);
const profileToggle = ref(false);

const emit = defineEmits(["openMenu"]);
const openMenu = () => {
  console.log("Open", props.showMenu);
  emit("openMenu");
};

const showProject = () => {
  projectToggle.value = !projectToggle.value;
};
const showNotification = () => {
  notificationToggle.value = !notificationToggle.value;
};
const showSearch = () => {
  searchToggle.value = !searchToggle.value;
};
const showFAQ = () => {
  faqToggle.value = !faqToggle.value;
};
const showProfile = () => {
  profileToggle.value = !profileToggle.value;
};

const logout = () => {
  localStorage.clear();
  router.push("/");
};

const unsubscribe = watchEffect(() => {
  initials.value = props.initials;
});
</script>

<style lang="scss" scoped></style>
