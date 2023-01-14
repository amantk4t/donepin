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
            v-model="email"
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
          <Dropdown :id_label="groupOptions[0].name" :options="groupOptions" />
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-col w-1/2">
            <span class="text-small">Role</span>
            <Dropdown :id_label="roleOptions[0].name" :options="roleOptions" />
          </div>
          <div class="flex flex-col w-1/2">
            <span class="text-small">Status</span>
            <Dropdown
              :id_label="statusOptions[0].name"
              :options="statusOptions"
            />
          </div>
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-row gap-2 items-center w-1/2">
            <input
              type="checkbox"
              aria-label="Email"
              name="Email"
              required="true"
              class="focus:ring-DPGREEN-500 focus:ring-inset ring-white"
              style="width: 15px; height: 15px"
            />
            <span class="text-default-light">Add Member to Attendance</span>
          </div>
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-col w-1/2">
            <span class="text-small">Working Time</span>
            <Dropdown :id_label="workingTime[0].name" :options="workingTime" />
          </div>
          <div class="flex flex-col w-1/2">
            <span class="text-small">Hours per Week</span>
            <input
              type="number"
              aria-label="Email"
              name="Email"
              required="true"
              class="form-default w-full"
            />
          </div>
        </div>
        <div class="flex flex-col">
          <span class="text-small">Working Days</span>
          <Dropdown :id_label="workingDays[0].name" :options="workingDays" />
        </div>
        <div class="flex flex-row gap-4">
          <div class="flex flex-col w-1/2">
            <span class="text-small">Vacation days per Year</span>
            <input
              type="number"
              aria-label="Email"
              name="Email"
              required="true"
              class="form-default w-full"
            />
            <div class="flex flex-row gap-4 mt-4">
              <div class="flex flex-row gap-2 items-center w-full">
                <input
                  type="checkbox"
                  aria-label="Email"
                  name="Email"
                  required="true"
                  class="focus:ring-DPGREEN-500 focus:ring-inset ring-white"
                  style="width: 15px; height: 15px"
                /><span class="text-default-light"
                  >Add Vacation Reset Month</span
                >
              </div>
            </div>
          </div>
          <div class="flex flex-col w-1/2">
            <span class="text-small">Vacation Reset Month</span>
            <Dropdown
              :id_label="vacationResetMonth[0].name"
              :options="vacationResetMonth"
            />
            <p class="mt-1 text-mini">
              The vacations left from last year will be lost automaticlly to the
              choosen month.
            </p>
          </div>
        </div>
      </div>
      <div class="flex flex-row justify-between">
        <div class="button-cancel" @click="toggleModal">
          <span>Cancel</span>
        </div>
        <div class="button-done" @click="checkValidation">
          <span>Done</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import Dropdown from "../util/Dropdown.vue";
import authApi from "@/api/authApi";
import type { IUser } from "@/api/types";
import { ref, onMounted, watchEffect, onUnmounted } from "vue";

const email = ref<string>("");
const users = ref({} as IUser[]);

const newMemberInfo = ref({
  email: "",
  group: "",
  role: "",
  status: "",
  attendance: false,
  workingTime: "",
  hoursPerWeek: 0,
  workingDays: "",
  vacationDaysPerYear: 0,
  vacationResetMonth: "",
});

const userFromSearch = ref({} as IUser);
const userFound = ref<string>("-1");

const isTyping = ref(false);

const inviteNewMember = async () => {
  // const response = await authApi.inviteNewMember(newMemberInfo.value);
  // console.log(response);
};

const stop = watchEffect((onInvalidate) => {
  if (email.value.length > 0) {
    isTyping.value = true;
    const showTypingStatus = setTimeout(() => {
      console.log(email, "typing...");
      isTyping.value = false;
      checkValidation();
    }, 2000);
    onInvalidate(() => {
      clearTimeout(showTypingStatus);
    });
  }
});

defineProps({
  openModal: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["closeModal"]);
const toggleModal = () => {
  emit("closeModal");
};

const checkValidation = () => {
  if (isTyping.value) {
    return;
  } else {
    users.value.find((user) => {
      if (user.email == email.value) {
        console.log(`email ${user.email} is registered`);
        userFound.value = "1";
        userFromSearch.value = user;
        return userFromSearch.value;
      } else {
        console.log(`email ${user.email} is not registered`);
        userFromSearch.value = {} as IUser;
        userFound.value = "0";
      }
    });
  }
};

const roleOptions = ref([
  { name: "Owner", value: "owner" },
  { name: "Developer", value: "developer" },
  { name: "Manager", value: "manager" },
  { name: "Finance", value: "finance" },
]);

const workingTime = ref([
  { name: "Full Time", value: "fulltime" },
  { name: "Part Time", value: "parttime" },
  { name: "Freelancer", value: "freelancer" },
]);

const workingDays = ref([
  { name: "Monday", value: "monday" },
  { name: "Tuesday", value: "tuesday" },
  { name: "Wednesday", value: "wednesday" },
  { name: "Thursday", value: "thursday" },
  { name: "Friday", value: "friday" },
  { name: "Saturday", value: "saturday" },
  { name: "Sunday", value: "sunday" },
]);

const vacationResetMonth = ref([
  { name: "Jan", value: "january" },
  { name: "Feb", value: "february" },
  { name: "Mar", value: "march" },
  { name: "Apr", value: "april" },
  { name: "May", value: "may" },
  { name: "Jun", value: "june" },
  { name: "Jul", value: "july" },
  { name: "Aug", value: "august" },
  { name: "Sep", value: "september" },
  { name: "Oct", value: "october" },
  { name: "Nov", value: "november" },
  { name: "Dec", value: "december" },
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

const updateResetMonth = (value: string) => {
  console.log("Update reset month");
  // newMemberInfo.value.vacationResetMonth = value;
};

onMounted(() => {
  authApi.get("/user/getUsers").then((res) => {
    console.log(res);
    users.value = res.data;
  });
});
onUnmounted(() => stop());
</script>

<style scoped>
#add-new-member {
  @apply bg-white fixed justify-between overflow-y-auto right-0 top-0 z-30 duration-500 ease-in-out transform transition;
}
</style>
