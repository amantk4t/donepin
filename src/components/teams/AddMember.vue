<template>
  <div
    class="flex justify-end sm:w-96"
    :class="openModal ? ' -translate-x-0' : 'translate-x-full'"
    id="add-new-member"
  >
    <div
      class="dp-shadow flex flex-col gap-4 h-screen justify-between p-5 w-full sm:w-[500px]"
    >
      <div class="flex flex-col gap-4">
        <div class="flex justify-between">
          <span class="text-big">Invite a new member</span>
          <div class="button-close" @click="toggleModal">
            <img
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMiIGhlaWdodD0iMTMiIHZpZXdCb3g9IjAgMCAxMyAxMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTExLjU5NTggMS41OTcxN0wxLjYwNjIgMTEuNTg2NyIgc3Ryb2tlPSIjNTE1MTUxIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTEuNTk5IDExLjU5MjhMMS42MDEwNyAxLjU5Mjc3IiBzdHJva2U9IiM1MTUxNTEiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo="
            />
          </div>
        </div>
        <div class="flex flex-col">
          <span class="text-small">Email Address</span>
          <input
            type="email"
            aria-label="Email"
            name="Email"
            required="true"
            class="form-default w-full"
            :class="{ 'focus:border-red-400': userFound == '0' }"
            v-model="newMemberInfo.email"
          />
          <p
            v-if="userFound != '-1' || email !== ''"
            class="text-green-400 mt-1 text-[12px]]"
            :class="{ 'text-red-400': !userFound }"
          >
            {{
              userFound == "1"
                ? `${userFromSearch.firstName}  ${userFromSearch.lastName}`
                : "No account found with this email address"
            }}
          </p>
          <p class="mt-1 text-mini">
            Type the Email address to add a new member in your team. If the
            members does not have an account, please ask them to register first.
          </p>
        </div>
        <div class="flex flex-col">
          <span class="text-small">Group</span>
          <Dropdown
            @select-option="(option) => newMemberInfo.groups.push(option)"
            id_label="Select Group"
            :options="groupOptions"
          />
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-col w-1/2">
            <span class="text-small">Role</span>
            <Dropdown
              @select-option="
                (option) => {
                  newMemberInfo.roleId = option._id;
                  newMemberInfo.teamId = option.teamId;
                }
              "
              id_label="Select Group"
              :options="roleOptions"
            />
          </div>
          <div class="flex flex-col w-1/2">
            <span class="text-small">Status</span>
            <Dropdown
              @select-option="(option) => (newMemberInfo.status = option)"
              :id_label="statusOptions[0].name"
              :options="statusOptions"
            />
          </div>
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-row gap-2 items-center w-full">
            <input
              type="checkbox"
              class="checkbox checkbox-success checkbox-xs rounded-none"
              required="true"
              v-model="addAttendance"
            />
            <span class="text-default-light">Add Member to Attendance</span>
          </div>
        </div>
        <transition name="slide-up" appear>
          <AttendanceForm v-if="addAttendance" />
        </transition>
      </div>
      <div class="flex flex-row justify-between">
        <div class="button-cancel" @click="toggleModal">
          <span>Cancel</span>
        </div>
        <div class="button-done" @click="inviteNewMember">
          <span>Done</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import Dropdown from "../util/Dropdown.vue";
import authApi from "@/api/authApi";
import type { Group, IUser, Roles } from "@/api/types";
import { ref, onMounted, watchEffect, onUnmounted } from "vue";
import { useDataStore } from "@/stores/dataStore";
import AttendanceForm from "@/components/teams/AttendanceForm.vue";
import { storeToRefs } from "pinia";
import { createToast } from "mosha-vue-toastify";

const { adminEmail } = storeToRefs(useDataStore());
const email = ref<string>("");
const users = ref({} as IUser[]);
const addAttendance = ref<boolean>(false);

const newMemberInfo = ref({
  email: "",
  groups: [] as any,
  roleId: "" as any,
  status: "",
  teamId: "" as any,
  senderEmail: "",
});

const userFromSearch = ref({} as IUser);
const userFound = ref<string>("-1");

const isTyping = ref(false);

const inviteNewMember = async () => {
  console.log("Sender email", adminEmail.value);
  newMemberInfo.value.senderEmail = adminEmail.value;
  console.log("Invite member", newMemberInfo.value);
  const response = await authApi.post("/team/add-member/", newMemberInfo.value);
  console.log(response);
  console.log("New user: ", newMemberInfo.value);
  emit("fetchMembers");
  createToast("Member invitation sent successfully!", {
    type: "success",
    position: "top-right",
    timeout: 3000,
  });
};

const stop = watchEffect((onInvalidate) => {
  if (newMemberInfo.value.email.length > 0) {
    isTyping.value = true;
    const showTypingStatus = setTimeout(() => {
      isTyping.value = false;
      checkEmail();
      // useDataStore().checkValidation(newMemberInfo.value.email, isTyping.value);
    }, 2000);
    onInvalidate(() => {
      clearTimeout(showTypingStatus);
    });
  }
});

const checkEmail = () => {
  const user = users.value.find(
    (user) => user.email === newMemberInfo.value.email
  );
  if (user) {
    userFound.value = "1";
    userFromSearch.value = user;
  } else {
    userFound.value = "0";
    userFromSearch.value = {} as IUser;
  }
};

defineProps({
  openModal: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["closeModal", "fetchMembers"]);
const toggleModal = () => {
  emit("closeModal");
};

const roleOptions = ref([] as any);

const groupOptions = ref([] as any);

const statusOptions = ref([
  { name: "Active", value: "active" },
  { name: "Disabled", value: "disabled" },
]);

onMounted(async () => {
  console.log("Fetching users...");
  users.value = await useDataStore().fetchAllUsers();
  groupOptions.value = await useDataStore().fetchGroups();
  roleOptions.value = await useDataStore().fetchRoles();
  console.log("users", users.value);
});
onUnmounted(() => stop());
</script>

<style scoped>
#add-new-member {
  @apply bg-white fixed justify-between overflow-y-auto right-0 top-0 z-30 duration-500 ease-in-out transform transition;
}
</style>
