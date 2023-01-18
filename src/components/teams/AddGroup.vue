<template>
  <div
    class="flex justify-end sm:w-96"
    :class="openModal ? ' -translate-x-0' : 'translate-x-full'"
    id="add-new-group"
  >
    <div
      class="dp-shadow flex flex-col gap-4 h-screen justify-between p-5 w-full sm:w-[500px]"
    >
      <div class="flex flex-col gap-4">
        <div class="flex justify-between">
          <span class="text-big">Add Group</span>
          <div class="button-close" @click="toggleModal">
            <img
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMiIGhlaWdodD0iMTMiIHZpZXdCb3g9IjAgMCAxMyAxMyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTExLjU5NTggMS41OTcxN0wxLjYwNjIgMTEuNTg2NyIgc3Ryb2tlPSIjNTE1MTUxIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTEuNTk5IDExLjU5MjhMMS42MDEwNyAxLjU5Mjc3IiBzdHJva2U9IiM1MTUxNTEiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo="
            />
          </div>
        </div>
        <div class="flex flex-col">
          <span class="text-small">Group Name</span>
          <input
            type="text"
            required="true"
            class="form-default w-full"
            v-model="groupName"
          />
        </div>
        <div class="flex flex-col gap-4">
          <span class="-mb-3 text-small"
            >Current Members in this group {{ userFound }}</span
          >
          <div v-for="member in teamMembers"></div>
          <div class="flex flex-col">
            <!-- <div>
              <input
                name="email"
                type="email"
                v-for="(form, index) in memberForms"
                required="true"
                :placeholder="`Email for Member ${index + 1}`"
                class="form-default w-full my-1"
                v-model="email"
              />
              <p
                v-if="!userFound && email !== ''"
                class="text-green-400 mt-1 text-[8px]]"
                :class="{ 'text-red-400': !userFound }"
              >
                {{
                  userFound
                    ? `${userFromSearch.firstName}  ${userFromSearch.lastName}`
                    : "No account found with this email address"
                }}
              </p>
            </div>
             -->
            <Dropdown
              id_label="Add members"
              :options="members"
              @select-option="(member) => (selectedMember = member)"
            />
            <div
              class="mt-2 button-small-add cursor-pointer w-fit"
              @click="addNewMember"
              :disabled="!userFound"
            >
              <a>+ Add Member</a>
            </div>
          </div>
        </div>
      </div>
      <div class="flex flex-row justify-between">
        <div class="button-cancel" @click="toggleModal">
          <span>Cancel</span>
        </div>
        <div class="button-done" @click="addGroup">
          <span>Done</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from "vue";
import type { Group, IUser, Member } from "@/api/types";
import { createGroup } from "@/api/group";
import { useDataStore } from "@/stores/dataStore";
import { createToast } from "mosha-vue-toastify";
import type { PropType } from "vue";
import Dropdown from "../util/Dropdown.vue";

const props = defineProps({
  openModal: {
    type: Boolean,
    default: false,
  },
  members: {
    type: Array as PropType<any[]>,
    default: [],
  },
});

const groupName = ref<string>("");
const teamMembers = ref([] as IUser[]);
const groupMembers = ref([
  {
    groupId: "" as string,
    userId: "" as string,
    group: {} as Group,
    user: {} as IUser,
  },
] as any);
const selectedMember = ref({} as IUser);
const email = ref<string>("");
const memberForms = ref([
  {
    email: "",
  },
] as any);

const users = ref([] as IUser[]);
const userFromSearch = ref({} as IUser);
const userFound = ref<boolean>(false);

const addNewMember = () => {
  console.log("add new member: ", selectedMember.value);
};

const addMemberForm = () => {
  if (memberForms.length == 1 && !userFound.value) return;
  else if (memberForms[memberForms.length - 1].email == "") return;
  else {
    memberForms.value.push({
      email: "",
    });
  }
  userFound.value = false;
  console.log("New member form added");
};

const addGroup = () => {
  console.log(groupName.value);
  console.log(groupMembers.value);
  createGroup(
    useDataStore().teamId,
    groupName.value,
    "active",
    groupMembers.value
  );
  createToast(`Group ${groupName.value} created successfully`, {
    type: "success",
    position: "top-right",
    timeout: 3000,
  });
  emit("fetchGroups");
};

const emit = defineEmits(["closeModal", "fetchGroups"]);
const toggleModal = () => {
  emit("closeModal");
};

onMounted(async () => {
  users.value = await useDataStore().fetchAllUsers();
  console.log("members", props.members);
});
onUnmounted(async () => {
  stop();
});
</script>

<style scoped>
#add-new-group {
  @apply bg-white fixed justify-between overflow-y-auto right-0 top-0 z-30 duration-500 ease-in-out transform transition;
}
</style>
