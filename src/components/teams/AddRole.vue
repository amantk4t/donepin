<template>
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
          <span class="text-big">Add Role</span>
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
      </div>
      <div class="flex flex-row justify-between">
        <div class="button-cancel" @click="toggleModal">
          <span>Cancel</span>
        </div>
        <div class="button-done" @click="createRole"><span>Done</span></div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { createRoleAPI } from "@/api/roles";
import { useDataStore } from "@/stores/dataStore";
import { createToast } from "mosha-vue-toastify";

const props = defineProps({
  openModal: {
    type: Boolean,
    default: false,
  },
  teamId: {
    type: String,
    default: "",
  },
});

const roleName = ref<string>("");
const rolePermissions = ref({
  team: { access: true, manage: false },
  attendance: { access: false, manage: false },
  work: { access: false, manage: false },
  finance: { access: false, manage: false },
});

const createRole = async () => {
  if (roleName.value === "") return;
  const response = await createRoleAPI({
    name: roleName.value,
    finance: rolePermissions.value.finance,
    work: rolePermissions.value.work,
    attendance: rolePermissions.value.attendance,
    team: rolePermissions.value.team,
    teamId: props.teamId,
  });
  console.log(response);
  createToast(`Role ${roleName.value} created successfully`, {
    type: "success",
    position: "top-right",
    timeout: 3000,
  });
  roleName.value = "";
  rolePermissions.value = {
    team: { access: true, manage: false },
    attendance: { access: false, manage: false },
    work: { access: false, manage: false },
    finance: { access: false, manage: false },
  };
  emit("fetchRoles");
};

const emit = defineEmits(["closeModal", "fetchRoles"]);
const toggleModal = () => {
  emit("closeModal");
};
</script>

<style scoped>
#add-new-role {
  @apply bg-white fixed justify-between overflow-y-auto right-0 top-0 z-30 duration-500 ease-in-out transform transition;
}
</style>
