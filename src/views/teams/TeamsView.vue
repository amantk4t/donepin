<template>
  <div>
    <div
      class="bg-DPGREY-50 bg-opacity-20 flex flex-1 flex-col"
      id="main"
      src="images/icon-modify.svg"
    >
      <div class="bg-white dp-shadow px-5">
        <div class="flex flex-col">
          <div class="flex gap-5">
            <RouterLink to="/teams"
              ><button
                class="font-medium text-[15px] pb-1 border-b-2 border-b-[#91c959]"
              >
                Members
              </button>
            </RouterLink>
            <RouterLink to="/groups"
              ><button class="button-top-menu">Groups</button></RouterLink
            >
            <RouterLink to="/roles"
              ><button class="button-top-menu">Roles</button></RouterLink
            >
          </div>
        </div>
      </div>
      <div class="p-5">
        <div class="table-filter">
          <div class="flex gap-2">
            <div class="button-default" @click="toggleModal('add-member')">
              <img src="@/assets/images/icon-add-member.svg" class="w-5" />
              <span>Add Member</span>
            </div>
          </div>
          <div class="hidden xl:flex flex-row gap-2">
            <Dropdown id_label="Teams" :options="teamOptions" />
            <Dropdown id_label="Groups" :options="groupOptions" />
            <Dropdown id_label="Roles" :options="roleOptions" />
            <Dropdown id_label="Status" :options="statusOptions" />
          </div>
          <div>
            <button @click="viewFilters = true" class="flex xl:hidden">
              <img src="@/assets/images/icon-settings.svg" alt="" />
            </button>
          </div>
        </div>
        <div class="table-main">
          <div class="table-row-head">
            <div class="flex">
              <div class="flex p-2 w-60">
                <span class="text-small">Name</span>
              </div>
              <div class="hidden p-2 w-48 md:flex">
                <span class="text-small">Groups</span>
              </div>
              <div class="hidden p-2 w-48 md:flex">
                <span class="text-small">Role</span>
              </div>
              <div class="hidden p-2 w-28 md:flex">
                <span class="text-small">Status</span>
              </div>
            </div>
            <div class="flex items-end justify-end p-2 w-20">
              <span class="text-small">Actions</span>
            </div>
          </div>
          <div class="table-row-body">
            <div class="flex" id="table-left">
              <div class="flex flex-row gap-4 items-center p-2 w-60">
                <div class="avatar">
                  <span>JC</span>
                  <div class="avatar-status-online"></div>
                </div>
                <div class="flex flex-col">
                  <span class="text-default-semibold">Kirby Mini</span>
                  <span class="text-small">kirby@tailand.com</span>
                </div>
              </div>
              <div class="flex-wrap gap-1 hidden items-center p-2 w-48 md:flex">
                <div class="button-member"><span>The Managers Door</span></div>
                <div class="button-member"><span>Accountant</span></div>
                <div class="button-member"><span>Billing</span></div>
                <div class="button-member"><span>...</span></div>
              </div>
              <div class="hidden items-center md:flex p-2 w-48">
                <span
                  style="font-size: 13px"
                  class="text-default-light truncate"
                  >Employee</span
                >
              </div>
              <div class="hidden items-center p-2 w-28 md:flex">
                <div class="button-status-active"><span>Active</span></div>
              </div>
            </div>
            <div class="flex items-start justify-end p-2 w-20" id="table-right">
              <div class="relative">
                <div class="button-edit" @click="dropdownOpen = !dropdownOpen">
                  <img src="@/assets/images/icon-modify.svg" />
                </div>
                <div
                  v-show="dropdownOpen"
                  @click="dropdownOpen = false"
                  class="fixed inset-0 h-full w-full z-10"
                ></div>
                <div
                  v-show="dropdownOpen"
                  class="button-edit-dropdown dp-shadow"
                >
                  <div class="button-edit-dropdown-links">
                    <img
                      src="@/assets/images/icon-edit.svg"
                      class="button-edit-dropdown-icon"
                    /><span>Edit</span>
                  </div>
                  <div class="divider"></div>
                  <div class="button-edit-dropdown-links">
                    <img
                      src="@/assets/images/icon-delete.svg"
                      style="width: 12px; height: 20px"
                    /><span>Delete</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="table-row-body">
            <div class="flex" id="table-left">
              <div class="flex flex-row gap-4 items-center p-2 w-60">
                <div class="avatar">
                  <span>JC</span>
                  <div class="avatar-status-online"></div>
                </div>
                <div class="flex flex-col">
                  <span class="text-default-semibold">Kirby Mini</span>
                  <span class="text-small"
                    >kirby@tailsdfsdfdsfdsf dand.com</span
                  >
                </div>
              </div>
              <div class="flex-wrap gap-1 hidden items-center p-2 w-48 md:flex">
                <div class="button-member">
                  <span>Manager</span>
                </div>
              </div>
              <div class="hidden items-center p-2 w-48 md:flex">
                <span class="text-default-light truncate">Employee</span>
              </div>
              <div class="hidden items-center p-2 w-28 md:flex">
                <div class="button-status-disabled">
                  <span>Disabled</span>
                </div>
              </div>
            </div>
            <div
              class="flex items-center justify-end p-2 w-20"
              id="table-right"
            >
              <div class="relative">
                <button
                  @click="dropdownOpen = !dropdownOpen"
                  class="button-edit focus:outline-none relative"
                >
                  <img src="@/assets/images/icon-modify.svg" />
                </button>
                <div
                  v-show="dropdownOpen"
                  @click="dropdownOpen = false"
                  class="fixed inset-0 h-full w-full z-10"
                ></div>
                <div
                  v-show="dropdownOpen"
                  class="absolute bg-white dp-shadow right-0 rounded-md w-32 z-20"
                >
                  <a
                    href="#"
                    class="border-b border-gray-100 capitalize flex hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row hover:items-center px-4 py-3 text-xs"
                    target="_pg_blank"
                    ><img
                      src="@/assets/images/icon-edit.svg"
                      class="mr-2"
                    />Edit</a
                  >
                  <a
                    href="#"
                    class="capitalize flex flex-row hover:bg-DPGREY-50 hover:bg-opacity-20 hover:duration-200 hover:flex-row items-center px-4 py-3 text-xs"
                    target="_pg_blank"
                    ><img
                      src="@/assets/images/icon-delete.svg"
                      class="mr-2"
                      style="width: 12px; height: 20px"
                    />Delete</a
                  >
                </div>
              </div>
            </div>
          </div>
          <div class="table-row-body">
            <div class="flex" id="table-left">
              <div class="flex flex-row gap-4 items-center p-2 w-60">
                <div class="avatar">
                  <span>JC</span>
                  <div class="avatar-status-online"></div>
                </div>
                <div class="flex flex-col">
                  <span class="text-default-semibold">Kirby Mini</span>
                  <span class="text-small">kirby@tailand.com</span>
                </div>
              </div>
              <div class="flex-wrap gap-1 hidden items-center p-2 w-48 md:flex">
                <div class="button-member"><span>Manager</span></div>
                <div class="button-member"><span>Account</span></div>
              </div>
              <div class="hidden items-center p-2 w-48 md:flex">
                <span class="text-default-light truncate">Employee</span>
              </div>
              <div class="hidden items-center p-2 w-28 md:flex">
                <div class="button-status-pending"><span>Pending</span></div>
              </div>
            </div>
            <div class="flex items-start justify-end p-2 w-20" id="table-right">
              <div class="relative">
                <div class="button-edit" @click="dropdownOpen = !dropdownOpen">
                  <img src="@/assets/images/icon-modify.svg" />
                </div>
                <div
                  v-show="dropdownOpen"
                  @click="dropdownOpen = false"
                  class="fixed inset-0 h-full w-full z-10"
                ></div>
                <div
                  v-show="dropdownOpen"
                  class="button-edit-dropdown dp-shadow"
                >
                  <div class="button-edit-dropdown-links">
                    <img
                      src="@/assets/images/icon-edit.svg"
                      class="button-edit-dropdown-icon"
                    /><span>Edit</span>
                  </div>
                  <div class="divider"></div>
                  <div class="button-edit-dropdown-links">
                    <img
                      src="@/assets/images/icon-delete.svg"
                      style="width: 12px; height: 20px"
                    /><span>Delete</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="table-row-body">
            <div class="flex" id="table-left">
              <div class="flex flex-row gap-4 items-center p-2 w-60">
                <div class="avatar">
                  <span>JC</span>
                  <div class="avatar-status-online"></div>
                </div>
                <div class="flex flex-col">
                  <span class="text-default-semibold">Kirby Mini</span>
                  <span class="text-small">kirby@tailand.com</span>
                </div>
              </div>
              <div class="flex-wrap gap-1 hidden items-center p-2 w-48 md:flex">
                <div class="button-member"><span>Manager</span></div>
              </div>
              <div class="hidden items-center p-2 w-48 md:flex">
                <span class="text-default-light truncate">Employee</span>
              </div>
              <div class="hidden items-center p-2 w-28 md:flex">
                <div class="button-status-disabled"><span>Disabled</span></div>
              </div>
            </div>
            <div class="flex items-start justify-end p-2 w-20" id="table-right">
              <div class="relative">
                <div class="button-edit" @click="dropdownOpen = !dropdownOpen">
                  <img src="@/assets/images/icon-modify.svg" />
                </div>
                <div
                  v-show="dropdownOpen"
                  @click="dropdownOpen = false"
                  class="fixed inset-0 h-full w-full z-10"
                ></div>
                <div
                  v-show="dropdownOpen"
                  class="button-edit-dropdown dp-shadow"
                >
                  <div class="button-edit-dropdown-links">
                    <img
                      src="@/assets/images/icon-edit.svg"
                      class="button-edit-dropdown-icon"
                    /><span>Edit</span>
                  </div>
                  <div class="divider"></div>
                  <div class="button-edit-dropdown-links">
                    <img
                      src="@/assets/images/icon-delete.svg"
                      style="width: 12px; height: 20px"
                    /><span>Delete</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="table-row-body">
            <div class="flex" id="table-left">
              <div class="flex flex-row gap-4 items-center p-2 w-60">
                <div class="avatar">
                  <span>JC</span>
                  <div class="avatar-status-online"></div>
                </div>
                <div class="flex flex-col">
                  <span class="text-default-semibold">Kirby Mini</span>
                  <span class="text-small">kirby@tailand.com</span>
                </div>
              </div>
              <div class="flex-wrap gap-1 hidden items-center p-2 w-48 md:flex">
                <div class="button-member"><span>Manager</span></div>
              </div>
              <div class="hidden items-center p-2 w-48 md:flex">
                <span class="text-default-light truncate">Employee</span>
              </div>
              <div class="hidden items-center p-2 w-28 md:flex">
                <div class="button-status-active">
                  <span>Active</span>
                </div>
              </div>
            </div>
            <div class="flex items-start justify-end p-2 w-20" id="table-right">
              <div class="relative">
                <div class="button-edit" @click="dropdownOpen = !dropdownOpen">
                  <img src="@/assets/images/icon-modify.svg" />
                </div>
                <div
                  v-show="dropdownOpen"
                  @click="dropdownOpen = false"
                  class="fixed inset-0 h-full w-full z-10"
                ></div>
                <div
                  v-show="dropdownOpen"
                  class="button-edit-dropdown dp-shadow"
                >
                  <div class="button-edit-dropdown-links">
                    <img
                      src="@/assets/images/icon-edit.svg"
                      class="button-edit-dropdown-icon"
                    /><span>Edit</span>
                  </div>
                  <div class="divider"></div>
                  <div class="button-edit-dropdown-links">
                    <img
                      src="@/assets/images/icon-delete.svg"
                      style="width: 12px; height: 20px"
                    /><span>Delete</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="bg-white fixed flex flex-col h-screen xl:hidden justify-between modal overflow-y-auto pb-20 pt-4 px-5 right-0 shadow-md top-0 w-72 z-30 md:pb-4"
        id="filters-settings"
        v-if="viewFilters"
      >
        <div id="top" class="flex flex-col">
          <div class="flex justify-between mb-5" id="title">
            <p class="font-bold">Filters</p>
            <button class="focus:outline-none" @click="viewFilters = false">
              <img src="@/assets/images/icon-close.svg" />
            </button>
          </div>
          <label class="relative block border-b border-gray-200 mt-4">
            <span class="text-xs">Team</span>
            <Dropdown id_label="teams" :options="teamOptions" />
          </label>
          <label class="relative block border-b border-gray-200 mt-4">
            <span class="text-xs">Group</span>
            <Dropdown id_label="groups" :options="groupOptions" />
          </label>
          <label class="relative block border-b border-gray-200 mt-4">
            <span class="text-xs">Role</span>
            <Dropdown id_label="roles" :options="roleOptions" />
          </label>
          <label class="relative block border-b border-gray-200 mt-4">
            <span class="text-xs">Status</span>
            <Dropdown id_label="status" :options="statusOptions" />
          </label>
        </div>
        <div class="flex justify-between mt-5" id="bottom">
          <button
            class="bg-white border border-DPGREEN-500 border-dplgreen-400 border-solid flex focus:outline-none items-center justify-center px-3 py-2 rounded-lg text-xs"
            style="min-width: 110px"
            @click="viewFilters = false"
          >
            Cancel
          </button>
          <button
            class="bg-DPGREEN-500 border border-DPGREEN-500 border-dplgreen-400 border-solid flex focus:outline-none items-center justify-center px-3 py-2 rounded-lg text-white text-xs"
            style="min-width: 110px"
          >
            Done
          </button>
        </div>
      </div>

      <transition name="slide-fade">
        <!-- <NewMember /> -->
        <NewMember
          :openModal="addMemberModalShow"
          @closeModal="toggleModal('add-member')"
        />
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Member } from "@/api/types";
import { ref, onMounted } from "vue";
import { fetchMembers } from "@/api/teamApi";
import NewMember from "@/components/teams/AddMember.vue";
import Dropdown from "@/components/util/Dropdown.vue";

const teamMembers = ref([<Member>{}]);

const dropdownOpen = ref(false);
const viewFilters = ref(
  localStorage.getItem("viewFilters") === "true" ? true : false
);

const addMemberModalShow = ref<boolean>(false);

const teamOptions = ref([
  { name: "Design", value: "design" },
  { name: "Web", value: "web" },
  { name: "Finance", value: "finance" },
  { name: "Manage", value: "manage" },
]);

const roleOptions = ref([
  { name: "Owner", value: "owner" },
  { name: "Developer", value: "developer" },
  { name: "Manager", value: "manager" },
  { name: "Finance", value: "finance" },
]);

const groupOptions = ref([
  { name: "Design", value: "design" },
  { name: "Web", value: "web" },
  { name: "Finance", value: "finance" },
  { name: "Manage", value: "manage" },
]);

const statusOptions = ref([
  { name: "Active", value: "active" },
  { name: "Disabled", value: "disabled" },
]);

const toggleModal = (modalName: string) => {
  if (modalName === "add-member") {
    addMemberModalShow.value = !addMemberModalShow.value;
    console.log(addMemberModalShow.value);
  }
};

onMounted(async () => {
  // teamMembers.value = await fetchMembers()
});
</script>
