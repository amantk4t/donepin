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
          <span class="-mb-3 text-small" v-if="groupMembers.length != 0"
            >New Members list</span
          >
          <div class="flex flex-row gap-4" v-for="member in groupMembers">
            <div class="flex flex-row gap-4 items-center w-1/2">
              <div class="avatar">
                <span>{{
                  useDataStore().getInitial(member.firstName, member.lastName)
                }}</span>
                <div class="avatar-status-online"></div>
              </div>
              <div class="flex flex-col">
                <span class="text-default-semibold"
                  >{{ member.firstName }} {{ member.lastName }}</span
                ><span class="text-small">{{ member.email }}</span>
              </div>
            </div>
          </div>
          <div class="flex flex-col">
            <Dropdown
              id_label="Add members"
              :options="members"
              @select-option="(member) => (selectedMember = member)"
            />
            <div
              class="mt-2 button-small-add cursor-pointer w-fit"
              @click="addNewMember"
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
        <button
          class="button-done"
          :class="{
            'button-disabled': groupName === '',
          }"
          @click="addGroup"
          :disabled="groupName === ''"
        >
          <span>Done</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from "vue";
import type { IUser } from "@/api/types";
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
const groupMembers = ref([] as any[]);
const groupMembersId = ref([] as any);
const selectedMember = ref({} as any);

const users = ref([] as IUser[]);

const addNewMember = async () => {
  if (
    selectedMember.value.memberId &&
    !groupMembersId.value.includes(selectedMember.value.memberId)
  ) {
    groupMembersId.value.push(selectedMember.value);
    groupMembers.value.push(selectedMember.value);
  }
};

const addGroup = () => {
  console.log(groupName.value);
  console.log(groupMembersId.value);
  createGroup(
    useDataStore().teamId,
    groupName.value,
    "active",
    groupMembersId.value
  );
  createToast(
    `Group ${groupName.value} created successfully with ${groupMembers.value.length} members`,
    {
      type: "success",
      position: "top-right",
      timeout: 3000,
    }
  );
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
