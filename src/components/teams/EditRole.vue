<template>
  <transition name="slide-fade" appear>
    <div
      class="flex justify-end sm:w-96"
      :class="openModal ? ' -translate-x-0' : 'translate-x-full'"
      id="add-new-role"
    >
      <div
        class="dp-shadow flex flex-col gap-4 h-screen justify-between p-5 w-full sm:w-[500px]"
      >
        <div class="flex flex-col gap-4">
          <div class="flex justify-between">
            <span class="text-big">Edit Role</span>
            <div class="button-close" @click="toggleModal">
              <img
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMiIGhlaWdodD0iMTMiIHZpZXdCb3g9IjAgMCAxMyAxMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTExLjU5NTggMS41OTcxN0wxLjYwNjIgMTEuNTg2NyIgc3Ryb2tlPSIjNTE1MTUxIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTEuNTk5IDExLjU5MjhMMS42MDEwNyAxLjU5Mjc3IiBzdHJva2U9IiM1MTUxNTEiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo="
              />
            </div>
          </div>
          <div class="flex flex-col">
            <span class="text-small">Role Name</span>
            <input
              type="email"
              aria-label="Email"
              name="Email"
              required="true"
              class="form-default w-full"
              v-model="roleName"
            />
          </div>
          <div class="flex flex-row justify-between">
            <div class="flex justify-start text-default w-1/3">
              <span class="text-default-light">Module</span>
            </div>
            <div class="flex justify-center text-default w-1/3">
              <span class="text-default-light">Access</span>
            </div>
            <div class="flex justify-center text-default w-1/3">
              <span class="text-default-light">Manage</span>
            </div>
          </div>
          <div class="flex flex-row justify-between">
            <div class="flex justify-start text-default w-1/3">
              <span class="text-default">Team</span>
            </div>
            <div class="flex justify-center text-default w-1/3">
              <input
                type="checkbox"
                class="toggle toggle-success"
                :checked="rolePermissions.team.access"
                disabled
              />
            </div>
            <div class="flex justify-center text-default w-1/3">
              <input
                type="checkbox"
                class="toggle toggle-success"
                v-model="rolePermissions.team.manage"
              />
            </div>
          </div>
          <div class="flex flex-row justify-between">
            <div class="flex justify-start text-default w-1/3">
              <span class="text-default">Attendance</span>
            </div>
            <div class="flex justify-center text-default w-1/3">
              <input
                type="checkbox"
                class="toggle toggle-success"
                v-model="rolePermissions.attendance.access"
              />
            </div>
            <div class="flex justify-center text-default w-1/3">
              <input
                type="checkbox"
                class="toggle toggle-success"
                v-model="rolePermissions.attendance.manage"
              />
            </div>
          </div>
          <div class="flex flex-row justify-between">
            <div class="justify-start text-default w-1/3">
              <span class="text-default">Work</span>
            </div>
            <div class="flex justify-center text-default w-1/3">
              <input
                type="checkbox"
                class="toggle toggle-success"
                v-model="rolePermissions.work.access"
              />
            </div>
            <div class="flex justify-center text-default w-1/3">
              <input
                type="checkbox"
                class="toggle toggle-success"
                v-model="rolePermissions.work.manage"
              />
            </div>
          </div>
          <div class="flex flex-row justify-between">
            <div class="flex justify-start text-default w-1/3">
              <span class="text-default">Finance</span>
            </div>
            <div class="flex justify-center text-default w-1/3">
              <input
                type="checkbox"
                class="toggle toggle-success"
                v-model="rolePermissions.finance.access"
              />
            </div>
            <div class="flex justify-center text-default w-1/3">
              <input
                type="checkbox"
                class="toggle toggle-success"
                v-model="rolePermissions.finance.manage"
              />
            </div>
          </div>
          <div class="flex flex-col gap-4">
            <span class="-mb-3 text-small">Current Members with this role</span>
            <div class="flex flex-row gap-4 items-center">
              <div class="avatar">
                <span>JC</span>
                <div class="avatar-status-online"></div>
              </div>
              <div class="flex flex-col">
                <span class="text-default-semibold">Kirby Mini</span>
                <span class="text-small">kirby@tailand.com</span>
              </div>
            </div>
          </div>
        </div>
        <div class="flex flex-row justify-between">
          <div class="button-cancel" @click="toggleModal">
            <span>Cancel</span>
          </div>
          <div class="button-done" @click="editRole"><span>Done</span></div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script lang="ts" setup>
import type { Member, Roles } from "@/api/types";
import type { PropType } from "vue";
import { useDataStore } from "@/stores/dataStore";
import { ref, onMounted } from "vue";
import { createToast } from "mosha-vue-toastify";
import { updateRoleAPI } from "@/api/roles";

const roleName = ref<string>("");
const roleMembers = ref([] as Member[]);
const rolePermissions = ref({
  team: { access: false, manage: false },
  attendance: { access: false, manage: false },
  work: { access: false, manage: false },
  finance: { access: false, manage: false },
});

const props = defineProps({
  openModal: {
    type: Boolean,
    default: false,
  },
  role: {
    type: Object as PropType<Roles>,
    default: {},
  },
});

const emit = defineEmits(["closeModal", "fetchRoles"]);
const toggleModal = () => {
  emit("closeModal");
};

const editRole = async () => {
  if (roleName.value === "") return;
  console.log(rolePermissions.value);
  const response = await updateRoleAPI({
    name: roleName.value,
    roleId: props.role.id,
    finance: rolePermissions.value.finance,
    work: rolePermissions.value.work,
    attendance: rolePermissions.value.attendance,
    team: rolePermissions.value.team,
    teamId: useDataStore().teamId,
  });
  console.log(response);
  createToast(`Changes have been made successfully`, {
    type: "success",
    position: "top-right",
    timeout: 3000,
  });
  emit("fetchRoles");
};

onMounted(async () => {
  console.log(props.role);
  console.log(rolePermissions.value);
  // const members = await useDataStore().fetchMembersById(props.role?.teamId);
  // console.log(members);
  roleName.value = props.role?.name;
  rolePermissions.value = props.role;
});
</script>

<style scoped>
#add-new-role {
  @apply bg-white fixed justify-between overflow-y-auto right-0 top-0 z-30 duration-500 ease-in-out transform transition;
}
</style>
